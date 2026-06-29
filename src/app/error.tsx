
"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <section className="mx-auto max-w-xl space-y-5 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-red-400">
        Something went wrong
      </p>

      <h1 className="text-4xl font-bold">We could not load this page.</h1>

      <p className="text-gray-400">
        This might be a temporary issue with the movie API or your internet
        connection.
      </p>

      <p className="rounded-lg border border-gray-800 bg-gray-950 p-4 text-left text-sm text-gray-400">
        {error.message}
      </p>

      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
      >
        Try again
      </button>
    </section>
  );
}