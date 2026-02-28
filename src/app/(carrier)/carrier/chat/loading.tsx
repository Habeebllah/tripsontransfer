export default function loading() {
  return (
    <div className="flex h-full w-full animate-pulse flex-col">
      {/* Header Skeleton */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-white p-4">
        <div className="h-10 w-10 rounded-full bg-gray-300"></div>

        <div className="flex flex-col gap-2">
          <div className="h-4 w-32 rounded bg-gray-300"></div>
          <div className="h-3 w-20 rounded bg-gray-200"></div>
        </div>
      </div>

      {/* Messages Skeleton */}
      <div className="flex-1 space-y-5 overflow-hidden bg-gray-50 p-4">
        {/* Left bubble */}
        <div className="h-4 w-2/3 rounded bg-gray-300"></div>
        <div className="h-4 w-1/2 rounded bg-gray-200"></div>

        {/* Right bubble */}
        <div className="ml-auto h-4 w-3/4 rounded bg-gray-300"></div>
        <div className="ml-auto h-4 w-1/3 rounded bg-gray-200"></div>

        {/* More left */}
        <div className="h-4 w-1/2 rounded bg-gray-300"></div>

        {/* More right */}
        <div className="ml-auto h-4 w-2/3 rounded bg-gray-200"></div>
      </div>

      {/* Input Bar Skeleton */}
      <div className="flex items-center gap-3 border-t border-gray-200 bg-white p-4">
        <div className="h-10 flex-1 rounded bg-gray-200"></div>
        <div className="h-10 w-10 rounded bg-gray-300"></div>
      </div>
    </div>
  );
}
