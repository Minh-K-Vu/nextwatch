export default function MovieDetailsLoadingPage() {
  return (
    <section className="space-y-10">
      <div className="h-5 w-32 rounded bg-gray-800" />

      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="aspect-[2/3] rounded-xl bg-gray-900" />

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="h-4 w-36 rounded bg-gray-800" />
            <div className="h-12 w-full max-w-xl rounded bg-gray-800" />
            <div className="h-5 w-72 rounded bg-gray-800" />
          </div>

          <div className="space-y-3">
            <div className="h-5 w-full max-w-3xl rounded bg-gray-800" />
            <div className="h-5 w-full max-w-2xl rounded bg-gray-800" />
            <div className="h-5 w-full max-w-xl rounded bg-gray-800" />
          </div>

          <div className="flex gap-2">
            <div className="h-8 w-20 rounded-full bg-gray-800" />
            <div className="h-8 w-24 rounded-full bg-gray-800" />
            <div className="h-8 w-16 rounded-full bg-gray-800" />
          </div>

          <div className="h-12 w-40 rounded-lg bg-gray-800" />
        </div>
      </div>
    </section>
  );
}