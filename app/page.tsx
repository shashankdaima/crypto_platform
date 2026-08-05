import Leaderboard from "./components/leaderboard";
import { getLeaderboard } from "./lib/actions";

export default async function Home() {
  const initialData = await getLeaderboard("DAY", "PNL", 50);

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <Leaderboard
        initialData={initialData}
        initialTimePeriod="DAY"
        initialOrderBy="PNL"
      />
    </div>
  );
}
