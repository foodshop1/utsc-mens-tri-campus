import { useMemo } from "react";
import { rosterDetails } from "./rosterDetails";
import type { Player } from "./types";
import { usePlayerStats } from "./usePlayerStats";

/** Live names and season stats, merged with the hand-written roster details. */
export const usePlayers = () => {
  const { players: rows, loading, error } = usePlayerStats();

  const players = useMemo<Player[]>(
    () =>
      rows.map((row) => ({
        ...rosterDetails[row.PlayerId],
        id: row.PlayerId || row.Player,
        name: row.Player,
        season: row,
      })),
    [rows],
  );

  return { players, loading, error };
};
