import { useEffect, useState } from "react";

/** One row from the backend's /stats endpoint. Keys match the IMLeagues column names. */
export interface SeasonStats {
  PlayerId: string;
  Player: string;
  GP: number;
  "G TOT": number;
  "A TOT": number;
  "P TOT": number;
}

const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";
const STORAGE_KEY = "player-stats";
const MAX_AGE_MS = 10 * 60 * 1000;

const readStored = (): SeasonStats[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
};

// Shared by every view, so switching pages doesn't fetch again
let request: Promise<SeasonStats[]> | null = null;
let requestedAt = 0;

const loadStats = () => {
  if (!request || Date.now() - requestedAt > MAX_AGE_MS) {
    requestedAt = Date.now();
    request = fetch(`${API_URL}/stats`)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        return response.json();
      })
      .then((data: SeasonStats[]) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch {
          // Storage can be full or blocked; the app still works without it
        }
        return data;
      })
      .catch((err: Error) => {
        request = null;
        throw err;
      });
  }
  return request;
};

export const usePlayerStats = () => {
  // Show the last saved stats right away, then refresh in the background
  const [players, setPlayers] = useState<SeasonStats[]>(readStored);
  const [loading, setLoading] = useState(players.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    loadStats()
      .then((data) => {
        if (!active) return;
        setPlayers(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { players, loading, error };
};
