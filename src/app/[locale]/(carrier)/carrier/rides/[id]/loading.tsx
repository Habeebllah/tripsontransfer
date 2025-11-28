import React from "react";

export default function loading() {
  return (
    <section className="col-start w-full animate-pulse bg-white pb-20 lg:pb-0">
      {/* Navbar */}
      <nav className="border-Grey-50 flex items-center gap-5 border-b px-4 py-8">
        <div className="h-10 w-10 rounded-full bg-gray-200" />
        <div className="h-5 w-32 rounded bg-gray-200" />
      </nav>

      <div className="grid w-full grid-cols-1 gap-5 px-5 pb-8 md:grid-cols-2">
        {/* LEFT COLUMN */}
        <div className="col-start w-full pt-6 md:border-r md:pr-4">
          {/* ID + status */}
          <div className="mb-4 flex items-center justify-between">
            <div className="h-4 w-40 rounded bg-gray-200" />
            <div className="h-6 w-16 rounded-lg bg-gray-200" />
          </div>

          <div className="mb-6 flex items-center gap-2">
            <div className="h-4 w-24 rounded bg-gray-200" />
            <div className="h-1 w-1 rounded-full bg-gray-300" />
            <div className="h-4 w-20 rounded bg-gray-200" />
          </div>

          {/* MAIN CARD */}
          <div className="space-y-6 rounded-xl border p-4">
            {/* A to B section */}
            <div className="flex gap-4">
              {/* A/B dots */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-6 rounded-full bg-gray-300" />
                <div className="my-1 h-20 w-0.5 bg-gray-200" />
                <div className="h-6 w-6 rounded-full bg-gray-300" />
              </div>

              {/* Location texts */}
              <div className="flex flex-1 flex-col gap-6">
                <div>
                  <div className="mb-1 h-3 w-16 rounded bg-gray-300" />
                  <div className="h-4 w-40 rounded bg-gray-200" />
                </div>
                <div>
                  <div className="mb-1 h-3 w-16 rounded bg-gray-300" />
                  <div className="h-4 w-40 rounded bg-gray-200" />
                </div>
              </div>
            </div>

            {/* Info list */}
            <div className="space-y-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded bg-gray-300" />
                  <div className="h-4 w-44 rounded bg-gray-200" />
                </div>
              ))}
            </div>

            {/* Driver card */}
            <div className="space-y-4 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-full bg-gray-300" />
                  <div>
                    <div className="mb-1 h-3 w-20 rounded bg-gray-300" />
                    <div className="h-4 w-32 rounded bg-gray-200" />
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-200" />
                  <div className="h-10 w-10 rounded-full bg-gray-300" />
                </div>
              </div>

              <div className="h-10 w-32 rounded bg-gray-200" />
            </div>

            {/* Cancel button */}
            <div className="h-10 w-full rounded-md bg-gray-200" />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-start w-full space-y-6 py-5">
          {/* Status card */}
          <div className="rounded-xl border bg-white">
            <div className="border-b px-4 py-2">
              <div className="h-5 w-24 rounded bg-gray-200" />
            </div>

            <div className="flex h-[200px] gap-5 px-4 py-5">
              {/* Status bullets */}
              <div className="flex flex-col items-center justify-between">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <React.Fragment key={idx}>
                    <div className="h-6 w-6 rounded-full bg-gray-300" />
                    {idx < 2 && <div className="w-0.5 grow bg-gray-200" />}
                  </React.Fragment>
                ))}
              </div>

              {/* Text side */}
              <div className="flex flex-col justify-between">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i}>
                    <div className="mb-1 h-4 w-32 rounded bg-gray-200" />
                    <div className="h-3 w-20 rounded bg-gray-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Earnings card */}
          <div className="rounded-xl border bg-white">
            <div className="border-b px-4 py-2">
              <div className="h-5 w-24 rounded bg-gray-200" />
            </div>

            <div className="space-y-4 px-4 py-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="flex w-full items-center justify-between"
                >
                  <div className="h-4 w-20 rounded bg-gray-200" />
                  <div className="h-5 w-16 rounded bg-gray-300" />
                </div>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="rounded-xl border bg-white">
            <div className="border-b px-4 py-2">
              <div className="h-5 w-32 rounded bg-gray-200" />
            </div>
            <div className="space-y-4 px-4 py-5">
              <div className="h-4 w-48 rounded bg-gray-300" />
              <div className="h-10 w-32 rounded-md bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
