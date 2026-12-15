export interface Game {
  /** YYYY-MM-DD */
  date: string;
  time: string;
  opponent: string;
  /** Whether UTSC is listed as the home team */
  home: boolean;
  location: string;
  bus?: string;
  /** Add once the game has been played. `us` is UTSC's goals. */
  score?: { us: number; them: number };
}

export const games: Game[] = [
  { date: "2026-11-03", time: "8:00 pm", opponent: "St. George Blue", home: true, location: "Varsity Arena", bus: "6:30 pm", score: { us: 3, them: 6 } },
  { date: "2026-11-10", time: "8:00 pm", opponent: "St. George Red", home: false, location: "Varsity Arena", bus: "6:30 pm", score: { us: 2, them: 5 } },
  { date: "2026-11-17", time: "9:30 pm", opponent: "St. George Blue", home: false, location: "Varsity Arena", bus: "8:00 pm", score: { us: 2, them: 3 } },
  { date: "2026-11-24", time: "9:30 pm", opponent: "St. George Red", home: true, location: "Varsity Arena", bus: "8:00 pm", score: { us: 4, them: 6 } },
  { date: "2026-12-01", time: "10:15 pm", opponent: "UTM", home: true, location: "Scarborough Village Arena", score: { us: 5, them: 4 } },
  { date: "2027-01-19", time: "8:00 pm", opponent: "UTM", home: true, location: "Varsity Arena", bus: "6:30 pm" },
  { date: "2027-01-26", time: "8:00 pm", opponent: "St. George Red", home: false, location: "Varsity Arena", bus: "6:30 pm" },
  { date: "2027-02-07", time: "6:00 pm", opponent: "UTM", home: false, location: "Meadowvale Four Rinks", bus: "4:00 pm" },
  { date: "2027-02-23", time: "9:30 pm", opponent: "St. George Blue", home: false, location: "Varsity Arena", bus: "8:00 pm" },
];
