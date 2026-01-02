"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import GetUserName from "../../header/get-user-name";
import { formatLabel, getFirstName } from "@/helpers/string";
import { useEffect, useState, useTransition } from "react";
import { getChatRoomsApi } from "@/services/apis/chat.api";
import { Button } from "@/components/ui/button";
import ChatSkeletonLoading from "@/components/ui/loading/chat-skeleton-loading";
import { compareDesc } from "date-fns";

interface ChatListProps {
  className?: string;
  initialRooms: ChatRequestRoom[];
  selectedChatId?: string;
  initialNext: number | null;
  type?: "passenger" | "carrier";
}

export default function ChatList({
  className,
  initialRooms,
  selectedChatId,
  initialNext,
  type = "carrier",
}: ChatListProps) {
  const [rooms, setRooms] = useState(initialRooms);
  const [next, setNext] = useState<number | null>(initialNext);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setRooms(initialRooms);
  }, [initialRooms]);

  const sortedRooms = [...rooms].sort((a, b) => {
    const dateA = a.last_message_at ? new Date(a.last_message_at) : new Date(0);
    const dateB = b.last_message_at ? new Date(b.last_message_at) : new Date(0);
    return compareDesc(dateA, dateB);
  });

  const loadMore = () => {
    if (!next) return;

    startTransition(async () => {
      const rsp = await getChatRoomsApi(next);
      if (!rsp.ok) return;

      setRooms((prev) => [...prev, ...rsp.body.results]);
      setNext(rsp.body.next);
    });
  };

  return (
    <div
      className={cn("border-r border-gray-200 md:w-1/3 lg:block", className)}
    >
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-xl font-semibold">Chat</h2>
      </div>
      <div className="overflow-y-auto">
        {sortedRooms.map((room) => (
          <Link
            key={room.id}
            className={cn(
              "relative flex cursor-pointer items-center gap-4 p-4 hover:bg-gray-50",
              selectedChatId === String(room.id) ? "bg-blue-50" : "",
            )}
            href={
              type === "carrier"
                ? `/carrier/chat?chat=${room.id}`
                : `/user/chat?chat=${room.id}`
            }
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
              <span className="bg-Aqua-300 absolute top-2 right-2 w-fit rounded-full px-2 py-0.5 text-xs font-medium text-white">
                {formatLabel(room.request_type)}
              </span>
              <h3 className="font-medium">
                {getFirstName(room.passenger_fullname ?? "")}
              </h3>
              <p className="w-[180px] truncate text-sm text-gray-500">
                {room.last_message_preview?.content ?? ""}
              </p>
            </div>
            {Number(room.unread_count) > 0 && (
              <span className="rounded-full bg-red-500 px-2 text-xs text-white">
                {room.unread_count}
              </span>
            )}
          </Link>
        ))}
        {next && (
          <div className="mb-4 w-full">
            {isPending ? (
              <ChatSkeletonLoading />
            ) : (
              <div className="flex justify-center p-4">
                <Button
                  variant="outline"
                  onClick={loadMore}
                  disabled={isPending}
                >
                  View more
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
