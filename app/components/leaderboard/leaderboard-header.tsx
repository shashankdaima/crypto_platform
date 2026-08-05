import { formatSigned, pnlColor } from "../../lib/format";
import type { TimePeriod } from "../../lib/leaderboard";
import ThemeToggle from "../theme-toggle";

const PERIOD_LABEL: Record<TimePeriod, string> = {
  ALL: "All-time P&L",
  MONTH: "Past month P&L",
  WEEK: "Past week P&L",
  DAY: "Today's P&L",
};

export function LeaderboardHeader({
  timePeriod,
  periodTotal,
  updatedAt,
}: {
  timePeriod: TimePeriod;
  periodTotal: number;
  updatedAt: string;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Prediction Leaderboard
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Track the Top Prediction Traders on Polymarket
        </p>
        {updatedAt && (
          <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">
            P&L updated {updatedAt}
          </p>
        )}
      </div>
      <div className="flex flex-col items-end gap-2">
        <ThemeToggle />
        <div className="text-right">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            {PERIOD_LABEL[timePeriod]}
          </div>
          <div className={`text-xl font-semibold tabular-nums ${pnlColor(periodTotal)}`}>
            {formatSigned(periodTotal)}
          </div>
        </div>
      </div>
    </div>
  );
}
