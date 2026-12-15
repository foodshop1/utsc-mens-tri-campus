import type { PlayerDetails } from "./types";

/**
 * Details IMLeagues doesn't provide, keyed by PlayerId (see the /stats response).
 * Every field is optional. Anything left out is hidden on the site.
 *
 * Example:
 *   "00c30cc43b0d4f1583b29d9c68acd4f9": { number: 17, position: "Forward", year: "Junior" },
 */
export const rosterDetails: Record<string, PlayerDetails> = {};
