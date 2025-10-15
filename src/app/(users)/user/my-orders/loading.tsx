export default function loading() {
  return (
    <main>
      <section className="bg-Grey-10 w-full animate-pulse">
        <div className="col-start container py-16">
          {/* Page Title */}
          <div className="mb-10 h-8 w-40 rounded bg-gray-200"></div>

          {/* Tabs */}
          <div className="mb-8 flex space-x-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-10 w-28 rounded-xl bg-gray-200"></div>
            ))}
          </div>

          {/* Orders Skeleton List */}
          <div className="w-full space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-lg border border-gray-100 bg-white shadow-sm"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-24 rounded bg-gray-200"></div>
                    <div className="h-4 w-16 rounded bg-gray-200"></div>
                  </div>
                  <div className="h-4 w-12 rounded bg-gray-200"></div>
                </div>

                {/* Order Details */}
                <div className="space-y-6 p-4 md:p-6">
                  {/* Pickup & Dropoff */}
                  <div className="relative space-y-6">
                    <div className="flex items-start gap-3">
                      <div className="h-4 w-4 rounded-full bg-gray-300"></div>
                      <div className="space-y-2">
                        <div className="h-3 w-14 rounded bg-gray-200"></div>
                        <div className="h-4 w-48 rounded bg-gray-200"></div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-4 w-4 rounded-full bg-gray-300"></div>
                      <div className="space-y-2">
                        <div className="h-3 w-14 rounded bg-gray-200"></div>
                        <div className="h-4 w-48 rounded bg-gray-200"></div>
                      </div>
                    </div>
                  </div>

                  {/* Date & Button */}
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div className="flex gap-6">
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full bg-gray-300"></div>
                        <div className="h-3 w-24 rounded bg-gray-200"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full bg-gray-300"></div>
                        <div className="h-3 w-10 rounded bg-gray-200"></div>
                      </div>
                    </div>
                    <div className="h-8 w-40 rounded-lg bg-gray-300"></div>
                  </div>

                  {/* Driver Info (example visible skeleton) */}
                  <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                    <div className="h-3 w-32 rounded bg-gray-200"></div>
                    <div className="flex flex-wrap gap-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-gray-300"></div>
                          <div className="h-3 w-24 rounded bg-gray-200"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
