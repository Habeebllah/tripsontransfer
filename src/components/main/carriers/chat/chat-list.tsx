import { cn } from "@/lib/utils";
import Link from "next/link";
import GetUserName from "../../header/get-user-name";
import { formatLabel } from "@/helpers/string";

interface ChatListProps {
  className?: string;
  rooms: ChatRequestRoom[];
  selectedChatId?: string;
}

export default function ChatList({
  className,
  rooms,
  selectedChatId,
}: ChatListProps) {
  return (
    <div
      className={cn("border-r border-gray-200 md:w-1/3 lg:block", className)}
    >
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-xl font-semibold">Chat</h2>
      </div>
      <div className="overflow-y-auto">
        {rooms.map((room) => (
          <Link
            key={room.id}
            className={cn(
              "relative flex cursor-pointer items-center gap-4 p-4 hover:bg-gray-50",
              selectedChatId === String(room.id) ? "bg-blue-50" : "",
            )}
            href={`/carrier/chat?chat=${room.id}`}
          >
            <GetUserName
              fullName={room.passenger_fullname}
              className="border-Grey-100 size-10 border"
            />
            {/* <div className="relative mr-3 size-10 overflow-hidden rounded-full">
              <Image
                src={conversation.avatar}
                alt={conversation.name}
                layout="fill"
                objectFit="cover"
              />
            </div> */}
            <div className="grow">
              <span className="bg-Aqua-300 rounded-full px-2 py-1 text-xs font-medium text-white w-fit absolute top-2 right-2">
                {formatLabel(room.request_type)}
              </span>
              <h3 className="font-medium">{room.passenger_fullname}</h3>
              <p className="w-[180px] truncate text-sm text-gray-500">
                {typeof room.last_message_preview === "string"
                  ? room.last_message_preview
                  : room.last_message_preview?.content || ""}
              </p>
            </div>
            {Number(room.unread_count) > 0 && (
              <span className="rounded-full bg-red-500 px-2 text-xs text-white">
                {room.unread_count}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
