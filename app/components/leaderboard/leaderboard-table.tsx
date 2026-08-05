import {
  efficiency,
  formatEfficiency,
  formatSigned,
  formatUsdCompact,
  pnlColor,
} from "../../lib/format";
import type { LeaderboardEntry } from "../../lib/leaderboard";
import { SortHeader } from "./sort-header";
import { TraderCell } from "./trader-cell";
import type { SortDir, SortKey } from "./use-leaderboard";

export function LeaderboardTable({
  entries,
  sortKey,
  sortDir,
  onSort,
  isPending,
}: {
  entries: LeaderboardEntry[];
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  isPending: boolean;
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wide text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
            <SortHeader label="#" sortKey="rank" activeKey={sortKey} dir={sortDir} onSort={onSort} className="w-14" />
            <SortHeader label="Trader" sortKey="trader" activeKey={sortKey} dir={sortDir} onSort={onSort} />
            <SortHeader label="Volume" sortKey="vol" activeKey={sortKey} dir={sortDir} onSort={onSort} align="right" />
            <SortHeader label="P&L" sortKey="pnl" activeKey={sortKey} dir={sortDir} onSort={onSort} align="right" />
            <SortHeader label="Efficiency" sortKey="efficiency" activeKey={sortKey} dir={sortDir} onSort={onSort} align="right" />
          </tr>
        </thead>
        <tbody
          className={`divide-y divide-zinc-100 dark:divide-zinc-900 ${
            isPending ? "opacity-50" : ""
          }`}
        >
          {entries.map((entry) => (
            <LeaderboardRow key={entry.proxyWallet} entry={entry} />
          ))}
          {entries.length === 0 && !isPending && (
            <tr>
              <td colSpan={5} className="px-4 py-10 text-center text-zinc-400">
                No traders match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  const eff = efficiency(entry);
  const effColor = eff === null ? "text-zinc-400 dark:text-zinc-600" : pnlColor(eff);

  return (
    <tr className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
      <td className="px-4 py-3 text-zinc-400 dark:text-zinc-500">{entry.rank}</td>
      <td className="px-4 py-3">
        <TraderCell entry={entry} />
      </td>
      <td className="px-4 py-3 text-right tabular-nums text-zinc-600 dark:text-zinc-300">
        {formatUsdCompact(entry.vol)}
      </td>
      <td className={`px-4 py-3 text-right font-medium tabular-nums ${pnlColor(entry.pnl)}`}>
        {formatSigned(entry.pnl)}
      </td>
      <td className={`px-4 py-3 text-right tabular-nums ${effColor}`}>
        {formatEfficiency(eff)}
      </td>
    </tr>
  );
}
