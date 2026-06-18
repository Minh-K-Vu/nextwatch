import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-4xl font-bold">Movie not found</h1>

      <p className="text-gray-400">
        We could not find the movie you were looking for.
      </p>

      <Link
        href="/"
        className="inline-block rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
      >
        Back to home
      </Link>
    </section>
  );
}
