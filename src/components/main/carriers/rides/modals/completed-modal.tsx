export default function CompletedModal({}: { id: string }) {
  return (
    <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4">
      <div className="col-start gap-2">
        <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
          Awaiting Passenger confirmation
        </h2>
        <p className="text-Grey-400 text-sm font-normal md:text-base">
          We&apos;ll let you know when the client confirms that the service has
          been delivered.
        </p>
      </div>
    </div>
  );
}
