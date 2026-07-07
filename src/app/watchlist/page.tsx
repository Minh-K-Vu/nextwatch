import { WatchlistContent } from "@/components/WatchlistContent";

export default function WatchlistPage() {
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Your Watchlist</h1>

        <p className="mt-3 text-gray-400">
          Movies you have saved to watch later.
        </p>
      </div>

      <WatchlistContent />
    </section>
  );
}