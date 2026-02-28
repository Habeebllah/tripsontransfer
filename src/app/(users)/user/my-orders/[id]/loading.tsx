export default function loading() {
  return (
    <main className="container animate-pulse py-8">
      <div className="flex-between w-full">
        <div className="h-4 w-28 rounded bg-gray-200" />
        <div className="h-4 w-28 rounded bg-gray-200" />
      </div>
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        {/* Booking Info Skeleton */}
        <div className="w-full rounded-xl border border-gray-100 bg-white shadow-md">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <div className="h-4 w-28 rounded bg-gray-200"></div>
            <div className="h-4 w-4 rounded bg-gray-200"></div>
          </div>

          <div className="space-y-5 p-4">
            {/* Pickup */}
            <div className="flex items-start gap-3">
              <div className="h-4 w-4 rounded-full bg-gray-300"></div>
              <div className="space-y-2">
                <div className="h-3 w-14 rounded bg-gray-200"></div>
                <div className="h-4 w-48 rounded bg-gray-200"></div>
              </div>
            </div>

            {/* Dropoff */}
            <div className="flex items-start gap-3">
              <div className="h-4 w-4 rounded-full bg-gray-300"></div>
              <div className="space-y-2">
                <div className="h-3 w-14 rounded bg-gray-200"></div>
                <div className="h-4 w-48 rounded bg-gray-200"></div>
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
              <div className="h-12 w-20 rounded-md bg-gray-200"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded bg-gray-200"></div>
                <div className="flex gap-2">
                  <div className="h-3 w-16 rounded bg-gray-200"></div>
                  <div className="h-3 w-16 rounded bg-gray-200"></div>
                </div>
              </div>
              <div className="h-4 w-10 rounded bg-gray-200"></div>
            </div>

            {/* Date, Distance, etc. */}
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-gray-300"></div>
                  <div className="h-3 w-40 rounded bg-gray-200"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info Skeleton */}
        <div className="w-full rounded-xl border border-gray-100 bg-white p-4 shadow-md">
          <div className="mb-6 h-5 w-48 rounded bg-gray-200"></div>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-32 rounded bg-gray-200"></div>
                <div className="h-10 w-full rounded-md bg-gray-200"></div>
              </div>
            ))}
            <div className="h-10 w-full rounded-lg bg-gray-300"></div>
          </div>
        </div>
      </section>
    </main>
  );
}
