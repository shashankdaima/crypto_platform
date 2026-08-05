"use client";

import type { LeaderboardEntry, OrderBy, TimePeriod } from "../../lib/leaderboard";
import { LeaderboardFilters } from "./leaderboard-filters";
import { LeaderboardHeader } from "./leaderboard-header";
import { LeaderboardTable } from "./leaderboard-table";
import { useLeaderboard } from "./use-leaderboard";

export default function Leaderboard({
  initialData,
  initialTimePeriod,
  initialOrderBy,
}: {
  initialData: LeaderboardEntry[];
  initialTimePeriod: TimePeriod;
  initialOrderBy: OrderBy;
}) {
  const lb = useLeaderboard(initialData, initialTimePeriod, initialOrderBy);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <LeaderboardHeader
        timePeriod={lb.timePeriod}
        periodTotal={lb.periodTotal}
        updatedAt={lb.updatedAt}
      />

      <LeaderboardFilters
        search={lb.search}
        onSearchChange={lb.setSearch}
        filteredCount={lb.filteredCount}
        totalCount={lb.totalCount}
        timePeriod={lb.timePeriod}
        onTimePeriodChange={lb.setTimePeriod}
        minVolume={lb.minVolume}
        onMinVolumeToggle={lb.toggleMinVolume}
      />

      {lb.error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-400">
          {lb.error}
        </div>
      )}

      <LeaderboardTable
        entries={lb.sorted}
        sortKey={lb.sortKey}
        sortDir={lb.sortDir}
        onSort={lb.handleSort}
        isPending={lb.isPending}
      />

      <p className="mt-4 text-xs text-zinc-400 dark:text-zinc-600">
        Data from{" "}
        <a
          href="https://docs.polymarket.com/api-reference/core/get-trader-leaderboard-rankings"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-zinc-600 dark:hover:text-zinc-400"
        >
          Polymarket&apos;s public leaderboard API
        </a>
        . Ranked by {lb.orderBy === "PNL" ? "profit & loss" : "volume"}.
      </p>
    </div>
  );
}
