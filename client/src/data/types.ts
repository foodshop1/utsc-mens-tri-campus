export type Position = "Forward" | "Defense" | "Goalie";

export type ClassYear = "Freshman" | "Sophomore" | "Junior" | "Senior" | "Graduate";

export interface PlayerStats {
  speed: number;
  shooting: number;
  passing: number;
  defense: number;
  physicality: number;
  goaltending: number;
}

import type { SeasonStats } from "./usePlayerStats";

export interface PlayerDetails {
  number?: number;
  position?: Position;
  year?: ClassYear;
  campus?: "North Campus" | "East Campus" | "South Campus";
  hometown?: string;
  height?: string;
  weightLb?: number;
  bio?: string;
  stats?: PlayerStats;
}

export interface Player extends PlayerDetails {
  id: string;
  name: string;
  season: SeasonStats;
}

export const fullName = (p: Player): string => p.name;

const POSITION_WEIGHTS: Record<Position, Partial<Record<keyof PlayerStats, number>>> = {
  Forward: { speed: 0.26, shooting: 0.3, passing: 0.22, physicality: 0.14, defense: 0.08 },
  Defense: { defense: 0.34, physicality: 0.26, passing: 0.2, speed: 0.14, shooting: 0.06 },
  Goalie: { goaltending: 0.62, defense: 0.18, speed: 0.1, passing: 0.1 },
};

/** Null until a player has both a position and ratings in rosterDetails. */
export const getOverall = (p: Player): number | null => {
  const { position, stats } = p;
  if (!position || !stats) return null;
  const total = Object.entries(POSITION_WEIGHTS[position]).reduce((sum, [key, weight]) => {
    return sum + stats[key as keyof PlayerStats] * (weight ?? 0);
  }, 0);
  return Math.round(total);
};

export const seasonTotals = (p: Player) => [
  { label: "GP", value: p.season.GP },
  { label: "G", value: p.season["G TOT"] },
  { label: "A", value: p.season["A TOT"] },
  { label: "PTS", value: p.season["P TOT"] },
];

export const overallTier = (overall: number): "gold" | "maroon" | "slate" => {
  if (overall >= 88) return "gold";
  if (overall >= 78) return "maroon";
  return "slate";
};
