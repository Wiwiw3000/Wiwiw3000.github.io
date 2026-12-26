import type { Comfort, Environment, Force, Monster, Stat } from "./monsters.ts";

export const MAX_LEVEL = 50;
export const statNames: Stat[] = ["sila", "wytrzymalosc", "szybkosc", "spryt", "groza"];

export type Room = {
  level: number;
  environment: Environment | null;
  force: { type: Force; level: number }[];
  comfort: { type: Comfort; level: number }[];
};

export const missions: Record<string, Partial<Record<Stat, number>>> = {
  czystka: { sila: 0.5, szybkosc: 0.3, groza: 0.2 },
  obrona: { wytrzymalosc: 0.5, sila: 0.3, groza: 0.2 },
  zwiad: { spryt: 0.5, szybkosc: 0.5 },
  nawiedzenie: { groza: 0.6, spryt: 0.4 },
};

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const baseTotal = (monster: Monster) => statNames.reduce((sum, stat) => sum + monster.base[stat], 0);

export function totalAt(monster: Monster, level: number) {
  const start = baseTotal(monster);
  const final = 400 + (100 - start) * 0.5;
  return start + ((final - start) * (level - 1)) / (MAX_LEVEL - 1);
}

export function statAt(monster: Monster, stat: Stat, level: number) {
  return (monster.base[stat] / baseTotal(monster)) * totalAt(monster, level);
}

export const need = (monster: Monster, level: number, missionsToday = 0) =>
  20 + 0.6 * monster.anger + 0.4 * level + 4 * missionsToday;

export function comfortOf(monster: Monster, room: Room) {
  const environment = room.environment === monster.loves ? 30 : room.environment === monster.hates ? -20 : 10;
  const items = room.comfort.reduce((sum, item) => {
    const points = monster.likes.includes(item.type) ? 7 : item.type === monster.dislikes ? -5 : 3;
    return sum + points * item.level;
  }, 0);
  return clamp(environment + items, 0, 100);
}

export function forceOf(monster: Monster, room: Room) {
  const items = room.force.reduce((sum, item) => {
    const points = item.type === monster.fears ? 8 : item.type === monster.resists ? 2 : 5;
    return sum + points * item.level;
  }, 0);
  return clamp(15 + 5 * room.level + items, 0, 100);
}

export const hold = (monster: Monster, room: Room) =>
  monster.comfortWeight * comfortOf(monster, room) + (1 - monster.comfortWeight) * forceOf(monster, room);

export const escapeChance = (monster: Monster, level: number, room: Room, missionsToday = 0) =>
  clamp((need(monster, level, missionsToday) - hold(monster, room)) * 0.005, 0.005, 0.3);

export const sealChance = (monster: Monster, level: number, room: Room, failures = 0) =>
  clamp(0.75 + (hold(monster, room) - need(monster, level)) * 0.01 + failures * 0.15, 0.4, 0.95);

export function missionChance(monster: Monster, level: number, mission: string, missionLevel: number) {
  const power = Object.entries(missions[mission]).reduce(
    (sum, [stat, weight]) => sum + statAt(monster, stat as Stat, level) * weight, 0);
  const difficulty = 16 + (missionLevel - 1) * 1.35;
  return clamp(0.5 + 0.75 * (power / difficulty - 1), 0.05, 0.95);
}

export const xpToNext = (level: number) => Math.round(38 * level ** 1.2);
export const missionXp = (missionLevel: number) => 50 + 10 * missionLevel;
export const missionCoins = (missionLevel: number) => 20 + 4 * missionLevel;
export const foodCost = (level: number) => 10 + 2 * level;
export const itemCost = (nextLevel: number) => Math.round((100 * nextLevel ** 1.8) / 10) * 10;
export const wallCost = (nextLevel: number) => Math.round((300 * (nextLevel - 1) ** 1.8) / 10) * 10;
export const roomCost = (count: number) => 1500 * (count - 2) ** 2;
export const ENVIRONMENT_COST = 150;
export const DAILY_COINS = 60;
export const SHARDS_PER_SEAL = 6;
export const SHARD_MISSIONS_PER_DAY = 6;

const sumTo = (level: number, cost: (level: number) => number) =>
  Array.from({ length: level }, (_, index) => cost(index + 1)).reduce((sum, value) => sum + value, 0);

export const roomValue = (room: Room) =>
  sumTo(room.level, (level) => (level > 1 ? wallCost(level) : 0)) +
  [...room.force, ...room.comfort].reduce((sum, item) => sum + sumTo(item.level, itemCost), 0) +
  (room.environment ? ENVIRONMENT_COST : 0);

export const repairCost = (room: Room) => Math.round(roomValue(room) * 0.01);
