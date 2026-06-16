import Image from "next/image";

export default function Home() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
          Movie discovery app
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
          Find your next watch.
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-300">
          NextWatch helps you discover movies, build a watchlist, and get
          recommendations based on your movie preferences.
        </p>
      </div>
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h2 className="text-2xl font-semibold text-gray-400">Coming next</h2>

        <p className="mt-2 text-gray-400">
          In the next step, we will connect to the TMDb API and show real
          trending movies here.
        </p>
      </div>
    </section>
  );
}
