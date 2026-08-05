import { TIME_PERIODS, type TimePeriod } from "../../lib/leaderboard";

export function LeaderboardFilters({
  search,
  onSearchChange,
  filteredCount,
  totalCount,
  timePeriod,
  onTimePeriodChange,
  minVolume,
  onMinVolumeToggle,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  filteredCount: number;
  totalCount: number;
  timePeriod: TimePeriod;
  onTimePeriodChange: (period: TimePeriod) => void;
  minVolume: boolean;
  onMinVolumeToggle: () => void;
}) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search traders..."
          className="w-56 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500"
        />
        <span className="whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">
          {filteredCount} of {totalCount} traders
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-800">
          {TIME_PERIODS.map((p) => (
            <button
              key={p.value}
              onClick={() => onTimePeriodChange(p.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                timePeriod === p.value
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          onClick={onMinVolumeToggle}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            minVolume
              ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900"
              : "border-zinc-200 text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-50"
          }`}
        >
          $5+ vol
        </button>
      </div>
    </div>
  );
}
