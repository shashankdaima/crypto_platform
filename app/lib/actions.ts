"use server";

import type { LeaderboardEntry, OrderBy, TimePeriod } from "./leaderboard";

const UPSTREAM_URL = "https://data-api.polymarket.com/v1/leaderboard";

export async function getLeaderboard(
  timePeriod: TimePeriod,
  orderBy: OrderBy,
  limit = 50
): Promise<LeaderboardEntry[]> {
  const url = new URL(UPSTREAM_URL);
  url.searchParams.set("timePeriod", timePeriod);
  url.searchParams.set("orderBy", orderBy);
  url.searchParams.set("limit", String(limit));

  const res = await fetch(url, {
    headers: { accept: "application/json" },
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch leaderboard from Polymarket");
  }

  return res.json();
}
