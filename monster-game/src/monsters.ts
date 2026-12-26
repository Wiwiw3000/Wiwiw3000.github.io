export type Stat = "sila" | "wytrzymalosc" | "szybkosc" | "spryt" | "groza";
export type Environment = "dom" | "las" | "bagno" | "śnieg" | "woda" | "krypta" | "ruiny";
export type Force = "prąd" | "ogień" | "kolce" | "łańcuchy" | "pole" | "sól";
export type Comfort = "meble" | "jedzenie" | "zabawki" | "muzyka" | "światło" | "ciemność" | "krew";

export type Monster = {
  id: string;
  name: string;
  base: Record<Stat, number>;
  anger: number;
  comfortWeight: number;
  loves: Environment;
  hates: Environment;
  likes: [Comfort, Comfort];
  dislikes: Comfort;
  fears: Force;
  resists: Force;
};

const stats = (sila: number, wytrzymalosc: number, szybkosc: number, spryt: number, groza: number) =>
  ({ sila, wytrzymalosc, szybkosc, spryt, groza });

export const monsters: Monster[] = [
  { id: "domowik", name: "Domowik", base: stats(8, 16, 14, 24, 8), anger: 25, comfortWeight: 0.9, loves: "dom", hates: "bagno", likes: ["jedzenie", "meble"], dislikes: "krew", fears: "sól", resists: "łańcuchy" },
  { id: "lesnik", name: "Leśnik", base: stats(24, 30, 8, 14, 14), anger: 45, comfortWeight: 0.6, loves: "las", hates: "ruiny", likes: ["ciemność", "muzyka"], dislikes: "światło", fears: "ogień", resists: "kolce" },
  { id: "upior", name: "Upiór", base: stats(32, 18, 22, 8, 20), anger: 85, comfortWeight: 0, loves: "krypta", hates: "dom", likes: ["krew", "ciemność"], dislikes: "światło", fears: "ogień", resists: "prąd" },
  { id: "kikimora", name: "Kikimora", base: stats(8, 12, 20, 28, 14), anger: 55, comfortWeight: 0.5, loves: "bagno", hates: "śnieg", likes: ["zabawki", "ciemność"], dislikes: "muzyka", fears: "sól", resists: "kolce" },
  { id: "zmij", name: "Żmij", base: stats(34, 30, 10, 6, 20), anger: 75, comfortWeight: 0.3, loves: "ruiny", hates: "woda", likes: ["jedzenie", "światło"], dislikes: "zabawki", fears: "łańcuchy", resists: "ogień" },
  { id: "kappa", name: "Kappa", base: stats(16, 16, 22, 24, 4), anger: 35, comfortWeight: 0.8, loves: "woda", hates: "ruiny", likes: ["jedzenie", "zabawki"], dislikes: "światło", fears: "prąd", resists: "łańcuchy" },
  { id: "yuki", name: "Yuki-onna", base: stats(12, 14, 20, 20, 24), anger: 40, comfortWeight: 0.7, loves: "śnieg", hates: "las", likes: ["muzyka", "ciemność"], dislikes: "światło", fears: "ogień", resists: "kolce" },
  { id: "kuchisake", name: "Kuchisake-onna", base: stats(22, 8, 28, 10, 26), anger: 80, comfortWeight: 0.15, loves: "ruiny", hates: "las", likes: ["ciemność", "krew"], dislikes: "zabawki", fears: "pole", resists: "łańcuchy" },
  { id: "kasa", name: "Kasa-obake", base: stats(6, 10, 22, 14, 8), anger: 15, comfortWeight: 0.95, loves: "dom", hates: "krypta", likes: ["zabawki", "muzyka"], dislikes: "ciemność", fears: "ogień", resists: "prąd" },
  { id: "kropla", name: "Kropla Zero", base: stats(8, 28, 8, 10, 6), anger: 20, comfortWeight: 0.85, loves: "bagno", hates: "śnieg", likes: ["jedzenie", "światło"], dislikes: "muzyka", fears: "prąd", resists: "kolce" },
  { id: "rycerz", name: "Rdzawy Rycerz", base: stats(28, 38, 4, 6, 20), anger: 60, comfortWeight: 0.2, loves: "krypta", hates: "woda", likes: ["muzyka", "ciemność"], dislikes: "zabawki", fears: "prąd", resists: "ogień" },
  { id: "kanal13", name: "Dziewczyna z Kanału 13", base: stats(6, 12, 14, 26, 36), anger: 95, comfortWeight: 0, loves: "ruiny", hates: "las", likes: ["ciemność", "meble"], dislikes: "światło", fears: "pole", resists: "prąd" },
];
