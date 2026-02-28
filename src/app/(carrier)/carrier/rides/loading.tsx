export default function loading() {
  return (
    <section className="bg-Grey-10 w-full animate-pulse space-y-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-lg bg-white p-4 shadow-md">
          {/* Date & ID */}
          <div className="space-y-1">
            <div className="h-4 w-40 rounded bg-gray-200" />
            <div className="h-3 w-24 rounded bg-gray-200" />
          </div>

          {/* Pickup/Dropoff */}
          <div className="flex gap-4">
            {/* Left icons/lines */}
            <div className="flex flex-col items-center">
              <div className="size-6 rounded-full bg-gray-200" />
              <div className="my-1 h-20 w-1 rounded bg-gray-200" />
              <div className="size-6 rounded-full bg-gray-200" />
            </div>

            {/* Right details */}
            <div className="flex-1 space-y-4">
              <div>
                <div className="mb-1 h-3 w-20 rounded bg-gray-200" />
                <div className="h-4 w-48 rounded bg-gray-200" />
              </div>

              <div className="flex gap-6">
                <div className="h-4 w-20 rounded bg-gray-200" />
                <div className="h-4 w-20 rounded bg-gray-200" />
              </div>

              <div>
                <div className="mb-1 h-3 w-20 rounded bg-gray-200" />
                <div className="h-4 w-48 rounded bg-gray-200" />
              </div>
            </div>
          </div>

          {/* Vehicle + passengers */}
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 rounded bg-gray-200" />
            <div className="h-4 w-12 rounded bg-gray-200" />
          </div>

          {/* Action buttons */}
          <div className="h-10 w-full rounded bg-gray-200" />
        </div>
      ))}
    </section>
  );
}
