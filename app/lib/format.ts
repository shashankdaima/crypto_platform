import type { LeaderboardEntry } from "./leaderboard";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const usdCompact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatUsdCompact(value: number) {
  return usdCompact.format(value);
}

export function formatSigned(value: number) {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}${usd.format(Math.abs(value))}`;
}

export function pnlColor(value: number) {
  return value >= 0
    ? "text-emerald-600 dark:text-emerald-400"
    : "text-rose-600 dark:text-rose-400";
}

export function efficiency(entry: LeaderboardEntry) {
  return entry.vol > 0 ? entry.pnl / entry.vol : null;
}

export function formatEfficiency(value: number | null) {
  if (value === null) return "—";
  const sign = value >= 0 ? "+" : "-";
  return `${sign}${(Math.abs(value) * 100).toFixed(1)}%`;
}

export function shortenAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function displayName(entry: LeaderboardEntry) {
  return entry.userName || shortenAddress(entry.proxyWallet);
}

export function traderInitial(entry: LeaderboardEntry) {
  return displayName(entry).replace(/^0x/, "").charAt(0).toUpperCase();
}
