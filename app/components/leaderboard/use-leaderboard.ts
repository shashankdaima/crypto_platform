"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { getLeaderboard } from "../../lib/actions";
import { displayName, efficiency } from "../../lib/format";
import type { LeaderboardEntry, OrderBy, TimePeriod } from "../../lib/leaderboard";

export type SortKey = "rank" | "trader" | "vol" | "pnl" | "efficiency";
export type SortDir = "asc" | "desc";

const MIN_VOLUME_THRESHOLD = 5;
const PAGE_SIZE = 50;

function sortValue(entry: LeaderboardEntry, key: SortKey) {
  switch (key) {
    case "rank":
      return Number(entry.rank);
    case "trader":
      return displayName(entry).toLowerCase();
    case "vol":
      return entry.vol;
    case "pnl":
      return entry.pnl;
    case "efficiency":
      return efficiency(entry);
  }
}

export function useLeaderboard(
  initialData: LeaderboardEntry[],
  initialTimePeriod: TimePeriod,
  initialOrderBy: OrderBy
) {
  const [entries, setEntries] = useState(initialData);
  const [timePeriod, setTimePeriod] = useState(initialTimePeriod);
  const [orderBy, setOrderBy] = useState(initialOrderBy);
  const [sortKey, setSortKey] = useState<SortKey>(
    initialOrderBy === "VOL" ? "vol" : "pnl"
  );
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [search, setSearch] = useState("");
  const [minVolume, setMinVolume] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [updatedAt, setUpdatedAt] = useState("");
  const mounted = useRef(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only clock avoids SSR/CSR hydration mismatch
    setUpdatedAt(
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    );
  }, [entries]);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    startTransition(async () => {
      try {
        setError(null);
        setEntries(await getLeaderboard(timePeriod, orderBy, PAGE_SIZE));
      } catch {
        setError("Couldn't reach Polymarket. Try again shortly.");
      }
    });
  }, [timePeriod, orderBy]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      if (minVolume && e.vol < MIN_VOLUME_THRESHOLD) return false;
      if (!q) return true;
      return (
        displayName(e).toLowerCase().includes(q) ||
        e.proxyWallet.toLowerCase().includes(q)
      );
    });
  }, [entries, search, minVolume]);

  const sorted = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const va = sortValue(a, sortKey);
      const vb = sortValue(b, sortKey);
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });
  }, [filtered, sortKey, sortDir]);

  const periodTotal = useMemo(
    () => filtered.reduce((sum, e) => sum + e.pnl, 0),
    [filtered]
  );

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    if (key === "vol") setOrderBy("VOL");
    if (key === "pnl") setOrderBy("PNL");
  }

  return {
    sorted,
    totalCount: entries.length,
    filteredCount: filtered.length,
    timePeriod,
    setTimePeriod,
    orderBy,
    sortKey,
    sortDir,
    handleSort,
    search,
    setSearch,
    minVolume,
    toggleMinVolume: () => setMinVolume((v) => !v),
    error,
    isPending,
    updatedAt,
    periodTotal,
  };
}
