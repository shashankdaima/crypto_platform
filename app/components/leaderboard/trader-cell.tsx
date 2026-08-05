import { displayName, traderInitial } from "../../lib/format";
import type { LeaderboardEntry } from "../../lib/leaderboard";

export function TraderCell({ entry }: { entry: LeaderboardEntry }) {
  return (
    <div className="flex items-center gap-2.5">
      {entry.profileImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={entry.profileImage}
          alt=""
          className="h-7 w-7 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          {traderInitial(entry)}
        </div>
      )}
      <span className="font-medium text-zinc-800 dark:text-zinc-100">
        {displayName(entry)}
      </span>
      {entry.verifiedBadge && <VerifiedBadge />}
      {entry.xUsername && <XLink username={entry.xUsername} />}
    </div>
  );
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 text-sky-500"
      aria-label="Verified"
    >
      <path d="M12 2 9.5 4.5 6 4l-1 3.5L1.5 9 3 12l-1.5 3L6 16l1 3.5 3.5-.5L12 22l2.5-2.5 3.5.5 1-3.5 4.5-1L22 12l1.5-3L20 8.5l-1-3.5-3.5.5L12 2Zm-1.4 13.4-3.1-3.1 1.4-1.4 1.7 1.7 4.5-4.5 1.4 1.4-5.9 5.9Z" />
    </svg>
  );
}

function XLink({ username }: { username: string }) {
  return (
    <a
      href={`https://x.com/${username}`}
      target="_blank"
      rel="noreferrer"
      className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231ZM17.083 19.77h1.833L7.084 4.126H5.117Z" />
      </svg>
    </a>
  );
}
