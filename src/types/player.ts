export type Position = "GK" | "DEF" | "MID" | "FWD";

export type FormResult = "W" | "D" | "L";

export interface MatchRecord {
  date: string;
  opponent: string;
  result: string;
  goals: number;
  assists: number;
  rating: number;
  minutesPlayed: number;
}

export interface CareerEntry {
  club: string;
  from: number;
  to: number | null;
  appearances: number;
  goals: number;
  trophies: string[];
}

export interface SeasonStat {
  season: string;
  goals: number;
  assists: number;
  rating: number;
  appearances: number;
}

export interface Player {
  id: number;
  name: string;
  team: string;
  position: Position;
  price: number;
  goals: number;
  assists: number;
  rating: number;
  age: number;
  nationality: string;
  passAccuracy: number;
  cleanSheets?: number;
  tackles?: number;
  saves?: number;
  form: FormResult[];
  recentMatches: MatchRecord[];
  careerHistory: CareerEntry[];
  seasonStats: SeasonStat[];
  strengths: string[];
  weaknesses: string[];
  image: string;
}
