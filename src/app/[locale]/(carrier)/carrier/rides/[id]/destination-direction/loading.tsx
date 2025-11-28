export default function loading() {
  return (
    <div className="relative h-screen w-full animate-pulse">
      {/* Map skeleton */}
      <div className="h-full w-full bg-gray-200" />

      {/* Top panel skeleton */}
      <div className="absolute top-0 right-0 left-0 rounded-b-2xl bg-[#1A004B] p-4">
        <div className="mb-2 flex items-center">
          <div className="mr-2 h-6 w-6 rounded-full bg-gray-500" />
          <div>
            <div className="mb-1 h-4 w-40 rounded bg-gray-500"></div>
            <div className="h-3 w-28 rounded bg-gray-600"></div>
          </div>
        </div>

        <div className="flex items-center">
          <div className="mr-1 h-4 w-4 rounded bg-gray-500"></div>
          <div className="h-3 w-44 rounded bg-gray-600"></div>
        </div>

        <div className="mt-1 ml-5 h-3 w-32 rounded bg-gray-600"></div>

        <div className="mt-2 flex justify-center">
          <div className="h-5 w-5 rounded bg-gray-500"></div>
        </div>
      </div>

      {/* Bottom panel skeleton */}
      <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4 shadow-lg">
        <div className="mb-2 flex justify-center">
          <div className="h-1 w-10 rounded-full bg-gray-300"></div>
        </div>

        <div className="mb-2 h-4 w-40 rounded bg-gray-300"></div>

        <div className="flex items-center">
          <div className="mr-1 h-4 w-4 rounded bg-gray-400"></div>
          <div className="h-3 w-52 rounded bg-gray-300"></div>
        </div>
      </div>
    </div>
  );
}
