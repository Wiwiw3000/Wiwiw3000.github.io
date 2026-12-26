import { monsters, type Force, type Monster } from "./monsters.ts";
import {
  DAILY_COINS, ENVIRONMENT_COST, SHARDS_PER_SEAL, SHARD_MISSIONS_PER_DAY, MAX_LEVEL, baseTotal, escapeChance, foodCost, itemCost, missionChance, missionCoins,
  missionXp, missions, hold, repairCost, roomCost, sealChance, totalAt, wallCost, xpToNext, type Room,
} from "./rules.ts";

let seed = 13;
const random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
const newRoom = (): Room => ({ level: 1, environment: null, force: [], comfort: [] });

const copy = (room: Room): Room => structuredClone(room);

function upgrades(monster: Monster, room: Room) {
  const options: { room: Room; cost: number }[] = [];
  if (room.environment === null) options.push({ room: { ...copy(room), environment: monster.loves }, cost: ENVIRONMENT_COST });
  if (room.level < 5) options.push({ room: { ...copy(room), level: room.level + 1 }, cost: wallCost(room.level + 1) });
  const spare = (["łańcuchy", "kolce", "pole"] as Force[]).find((type) => type !== monster.fears && type !== monster.resists)!;
  for (const type of [monster.fears, spare]) {
    const next = copy(room);
    let item = next.force.find((entry) => entry.type === type);
    if (!item) next.force.push((item = { type, level: 0 }));
    if (item.level < 5) options.push({ room: next, cost: itemCost(++item.level) });
  }
  for (const type of monster.likes) {
    const next = copy(room);
    let item = next.comfort.find((entry) => entry.type === type);
    if (!item) next.comfort.push((item = { type, level: 0 }));
    if (item.level < 5) options.push({ room: next, cost: itemCost(++item.level) });
  }
  return options;
}

function bestUpgrade(monster: Monster, room: Room) {
  return upgrades(monster, room)
    .map((option) => ({ ...option, value: (hold(monster, option.room) - hold(monster, room)) / option.cost }))
    .filter((option) => option.value > 0)
    .sort((a, b) => b.value - a.value)[0];
}

const bestMission = (monster: Monster, level: number) =>
  Object.keys(missions).sort((a, b) => missionChance(monster, level, b, level) - missionChance(monster, level, a, level))[0];

console.log("\nPOTWORY: start, maksimum, najlepsza misja, ucieczka na dobę");
console.table(monsters.map((monster) => {
  let ready = newRoom();
  let spent = 0;
  for (let next = bestUpgrade(monster, ready); next && escapeChance(monster, 1, ready) > 0.02; next = bestUpgrade(monster, ready)) {
    ready = next.room;
    spent += next.cost;
  }
  let full = newRoom();
  for (let next = bestUpgrade(monster, full); next; next = bestUpgrade(monster, full)) full = next.room;
  const mission = bestMission(monster, 1);
  return {
    potwór: monster.name, "suma 1": baseTotal(monster), "suma 50": totalAt(monster, 50),
    misja: mission, szansa: percent(missionChance(monster, 1, mission, 1)), "szansa 50": percent(missionChance(monster, 50, mission, 50)),
    "pusty pokój": percent(escapeChance(monster, 1, newRoom())), "koszt do 2%": spent,
    "poz. 50, pełny pokój": percent(escapeChance(monster, 50, full)),
    "pieczęć pusty": percent(sealChance(monster, 1, newRoom())), "pieczęć gotowy": percent(sealChance(monster, 1, ready)),
  };
}));

type Snapshot = { level: number; coins: number; rooms: number; alarms: number; escapes: number; seals: number; risk: number };

const days = [1, 3, 7, 14, 30, 60, 90, 120];

function play(ids: string[], perDay: number, answered: number) {
  const recruit = (index: number) => ({
    monster: monsters.find((entry) => entry.id === ids[index % ids.length])!,
    level: 1, xp: 0, room: newRoom(), away: 0, risk: 0,
  });
  const team = [0, 1, 2].map(recruit);
  let coins = 500, alarms = 0, escapes = 0, shards = 0, misses = 0, seals = 0;
  const history: Snapshot[] = [];
  for (let day = 1; day <= 120; day++) {
    shards++;
    coins += DAILY_COINS;
    let shardMissions = 0;
    for (const unit of team) {
      if (unit.away > 0) { unit.away--; continue; }
      coins = Math.max(0, coins - foodCost(unit.level) - repairCost(unit.room));
      for (let attempt = 0; attempt < perDay; attempt++) {
        const mission = bestMission(unit.monster, unit.level);
        const success = random() < missionChance(unit.monster, unit.level, mission, unit.level);
        unit.xp += missionXp(unit.level) * (success ? 1 : 0.5) * (attempt === 0 ? 2 : 1);
        if (success) {
          coins += missionCoins(unit.level);
          if (shardMissions++ >= SHARD_MISSIONS_PER_DAY) continue;
          if (random() < 0.35 || misses >= 4) { shards++; misses = 0; } else misses++;
        }
      }
      while (unit.level < MAX_LEVEL && unit.xp >= xpToNext(unit.level)) unit.xp -= xpToNext(unit.level++);
      for (let next = bestUpgrade(unit.monster, unit.room);
        next && next.cost <= coins && escapeChance(unit.monster, unit.level, unit.room, perDay) > 0.02;
        next = bestUpgrade(unit.monster, unit.room)) {
        coins -= next.cost;
        unit.room = next.room;
      }
      unit.risk = escapeChance(unit.monster, unit.level, unit.room, perDay);
      if (random() < unit.risk) {
        alarms++;
        if (random() > answered) { escapes++; unit.away = 1; }
      }
    }
    while (team.length < 12 && coins >= roomCost(team.length + 1)) {
      coins -= roomCost(team.length + 1);
      team.push(recruit(team.length));
    }
    while (shards >= SHARDS_PER_SEAL) { shards -= SHARDS_PER_SEAL; seals++; }
    if (days.includes(day)) history.push({
      level: team[0].level, coins, rooms: team.length, alarms, escapes, seals,
      risk: Math.max(...team.map((unit) => unit.risk)),
    });
  }
  return history;
}

function average(ids: string[], perDay: number, answered: number) {
  const runs = Array.from({ length: 300 }, () => play(ids, perDay, answered));
  return days.map((day, index) => {
    const mean = (key: keyof Snapshot) => runs.reduce((sum, run) => sum + run[index][key], 0) / runs.length;
    return {
      dzień: day, "poziom pierwszego": mean("level").toFixed(1), monety: Math.round(mean("coins")), pokoje: mean("rooms").toFixed(1),
      alarmy: mean("alarms").toFixed(1), ucieczki: mean("escapes").toFixed(1), pieczęcie: mean("seals").toFixed(1),
      "największe ryzyko": percent(mean("risk")),
    };
  });
}

const deck = ["domowik", "kasa", "lesnik", "upior", "kikimora", "zmij", "kappa", "yuki", "rycerz", "kropla", "kuchisake", "kanal13"];
console.log("\nGRACZ AKTYWNY: 3 misje dziennie na potwora, reaguje na 80% alarmów, średnia z 300 gier");
console.table(average(deck, 3, 0.8));
console.log("\nGRACZ SPOKOJNY: 1 misja dziennie na potwora, reaguje na 50% alarmów, średnia z 300 gier");
console.table(average(deck, 1, 0.5));
console.log("\nKIEDY SŁABY DOGANIA SILNEGO: suma statystyk");
console.table([1, 10, 20, 30, 33, 34, 40, 50].map((level) => ({
  poziom: level, "Kasa-obake": totalAt(monsters[8], level).toFixed(0), Upiór: totalAt(monsters[2], level).toFixed(0),
})));
