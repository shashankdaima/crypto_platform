import type { SortDir, SortKey } from "./use-leaderboard";

export function SortHeader({
  label,
  sortKey,
  activeKey,
  dir,
  onSort,
  align = "left",
  className = "",
}: {
  label: string;
  sortKey: SortKey;
  activeKey: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  align?: "left" | "right";
  className?: string;
}) {
  const active = sortKey === activeKey;
  return (
    <th
      className={`px-4 py-3 font-medium ${
        align === "right" ? "text-right" : "text-left"
      } ${className}`}
    >
      <button
        onClick={() => onSort(sortKey)}
        className={`inline-flex items-center gap-1 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300 ${
          align === "right" ? "flex-row-reverse" : ""
        } ${active ? "text-zinc-700 dark:text-zinc-300" : ""}`}
      >
        {label}
        <span className="w-2.5 text-[10px] leading-none">
          {active ? (dir === "asc" ? "▲" : "▼") : ""}
        </span>
      </button>
    </th>
  );
}
