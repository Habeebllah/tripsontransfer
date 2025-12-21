export default function ChatSkeletonLoading() {
  return (
    <div className="space-y-2 overflow-y-auto w-full">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div
          key={idx}
          className="relative flex animate-pulse items-center gap-4 rounded-md bg-gray-100 p-4"
        >
          {/* Avatar placeholder */}
          <div className="h-10 w-10 rounded-full bg-gray-300" />

          <div className="flex-1 space-y-2">
            {/* Name placeholder */}
            <div className="h-4 w-1/3 rounded bg-gray-300"></div>
            {/* Message preview placeholder */}
            <div className="h-3 w-1/2 rounded bg-gray-300"></div>
          </div>

          {/* Label placeholder */}
          <div className="h-5 w-14 rounded bg-gray-300"></div>

          {/* Unread count placeholder */}
          <div className="h-5 w-5 rounded-full bg-gray-300"></div>
        </div>
      ))}
    </div>
  );
}
