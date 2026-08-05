export type TimePeriod = "DAY" | "WEEK" | "MONTH" | "ALL";
export type OrderBy = "PNL" | "VOL";

export interface LeaderboardEntry {
  rank: string;
  proxyWallet: string;
  userName: string;
  xUsername: string;
  verifiedBadge: boolean;
  vol: number;
  pnl: number;
  profileImage: string;
}

export const TIME_PERIODS: { value: TimePeriod; label: string }[] = [
  { value: "ALL", label: "ALL" },
  { value: "MONTH", label: "1M" },
  { value: "WEEK", label: "1W" },
  { value: "DAY", label: "1D" },
];
