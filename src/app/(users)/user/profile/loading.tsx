export default function loading() {
  return (
    <section className="w-full py-16">
      <div className="col-start container gap-6 py-16 md:py-24">
        <div className="flex w-full animate-pulse flex-col gap-y-6 rounded-xl bg-white p-3">
          <div className="bg-Grey-100 h-5 w-40 rounded" />

          <div className="grid w-full grid-cols-1 items-start gap-4 lg:grid-cols-[320px_1fr] lg:gap-0">
            <div className="flex flex-col gap-y-2">
              <div className="bg-Grey-200 h-4 w-32 rounded" />
              <div className="bg-Grey-200 h-3 w-40 rounded" />
            </div>
            <div className="flex items-center gap-3">
              <div
                className="bg-Grey-200 rounded-full"
                style={{ width: 72, height: 72 }}
              />
              <div className="flex flex-col gap-y-2">
                <div className="bg-Grey-200 h-6 w-24 rounded" />
                <div className="bg-Grey-200 h-3 w-32 rounded" />
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[320px_1fr] lg:gap-0">
            <div className="bg-Grey-200 h-4 w-28 rounded" />
            <div className="bg-Grey-300 h-10 w-full rounded" />
          </div>

          <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[320px_1fr] lg:gap-0">
            <div className="flex flex-col gap-y-2">
              <div className="bg-Grey-200 h-4 w-28 rounded" />
              <div className="bg-Grey-200 h-3 w-36 rounded" />
            </div>
            <div className="bg-Grey-100 h-10 w-full rounded" />
          </div>

          <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[320px_1fr] lg:gap-0">
            <div className="bg-Grey-200 h-4 w-28 rounded" />
            <div className="bg-Grey-300 h-10 w-full rounded" />
          </div>

          <div className="flex w-full items-center justify-end pt-5">
            <div className="bg-Grey-200 h-10 w-[138px] rounded" />
          </div>
        </div>
      </div>
    </section>
  );
}
