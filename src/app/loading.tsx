export default function LoadingPage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <div className="h-4 w-40 rounded bg-gray-800" />
        <div className="h-12 w-full max-w-xl rounded bg-gray-800" />
        <div className="h-6 w-full max-w-2xl rounded bg-gray-800" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl border border-gray-800 bg-gray-950"
          >
            <div className="aspect-[2/3] bg-gray-900" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-3/4 rounded bg-gray-800" />
              <div className="h-4 w-1/2 rounded bg-gray-800" />
              <div className="h-4 w-full rounded bg-gray-800" />
              <div className="h-4 w-5/6 rounded bg-gray-800" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}