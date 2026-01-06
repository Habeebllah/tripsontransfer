"use client";
import ChatHeader from "./chat-header";
import { cn } from "@/lib/utils";
import MessageInput from "./message-input";
import { mapChatMessageToUI, UIMessage } from "@/lib/mappers/chat";
import { useEffect, useRef, useState } from "react";
import ChatMessage from "./chat-message";
import { createChatRoomMessageReadAction } from "@/lib/actions/chat.action";
import { Loader2 } from "lucide-react";
import { getChatRoomMessagesApi } from "@/services/apis/chat.api";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { compareDesc } from "date-fns";
import { useAuthentication } from "@/context/authenticaion-context";
import { getFirstName } from "@/helpers/string";

interface ChatWindowProps {
  room: ChatRequestRoomDetail;
  messages: UIMessage[];
  className?: string;
  initialNext: number | null;
  type: "passenger" | "carrier";
}

export default function ChatWindow({
  room,
  messages: initialMessages,
  className,
  initialNext,
}: ChatWindowProps) {
  const [messages, setMessages] = useState<UIMessage[]>(initialMessages);
  const [next, setNext] = useState<number | null>(initialNext);
  const [isPending, setIsPending] = useState(false);
  const { user } = useAuthentication();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevRoomIdRef = useRef(room.id);

  // Deduplicate messages by ID before sorting to ensure no visual duplicates ever appear
  const uniqueMessages = Array.from(
    new Map(messages.map((m) => [String(m.id), m])).values(),
  );

  const sortedMessages = uniqueMessages.sort((a, b) => {
    const dateA = new Date(a.created_at);
    const dateB = new Date(b.created_at);
    return compareDesc(dateA, dateB);
  });

  useEffect(() => {
    // Only reset state if the room ID has actually changed
    if (prevRoomIdRef.current !== room.id) {
      setMessages(initialMessages);
      setNext(initialNext);
      prevRoomIdRef.current = room.id;
    }

    const restoreHistory = async () => {
      const targetPage = Number(searchParams.get("page") || 1);
      if (targetPage <= 1) return;

      setIsPending(true);
      try {
        // Fetch all missing pages from 2 up to the target page
        const pagesToFetch = [];
        for (let i = 2; i <= targetPage; i++) {
          pagesToFetch.push(i);
        }

        const responses = await Promise.all(
          pagesToFetch.map((p) => getChatRoomMessagesApi(String(room.id), p)),
        );

        const restoredMessages: UIMessage[] = [];
        let lastNext = initialNext;

        // Process responses in reverse (Oldest Page -> Newer Page) to maintain correct order
        for (let i = responses.length - 1; i >= 0; i--) {
          const rsp = responses[i];
          if (rsp.ok) {
            const pageMsgs = rsp.body.results.map((msg) =>
              mapChatMessageToUI(msg, room.passenger_email),
            );
            restoredMessages.push(...pageMsgs);
            // Update 'next' to point to the next page after the oldest one we fetched
            if (i === responses.length - 1) lastNext = rsp.body.next;
          }
        }

        setMessages((prev) => {
          const seenIds = new Set(prev.map((m) => m.id));
          const uniqueRestored = restoredMessages.filter((m) => {
            if (seenIds.has(m.id)) return false;
            seenIds.add(m.id);
            return true;
          });
          return [...uniqueRestored, ...prev];
        });
        setNext(lastNext);
      } catch (error) {
        console.error("Failed to restore chat history", error);
      } finally {
        setIsPending(false);
      }
    };

    restoreHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room.id]);

  useEffect(() => {
    setMessages((prev) => {
      // Create a map of existing messages
      const msgMap = new Map(prev.map((m) => [m.id, m]));

      // Merge new server messages (preferring server data over local)
      initialMessages.forEach((m) => msgMap.set(m.id, m));

      return Array.from(msgMap.values());
    });
  }, [initialMessages]);

  useEffect(() => {
    createChatRoomMessageReadAction(String(room.id));
  }, [room.id]);

  // Scroll to bottom on new messages
  useEffect(() => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight });
  }, [messages]);

  const loadMoreMessages = async () => {
    if (!next) return;
    setIsPending(true);

    try {
      const url = new URL(String(next));
      const page = Number(url.searchParams.get("page") || 1);

      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(page));
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });

      const rsp = await getChatRoomMessagesApi(String(room.id), page);

      if (!rsp.ok) return;

      const olderMessages = rsp.body.results.map((msg) =>
        mapChatMessageToUI(msg, room.passenger_email),
      );

      setMessages((prev) => {
        const seenIds = new Set(prev.map((m) => m.id));
        const uniqueOlder = olderMessages.filter((m) => {
          if (seenIds.has(m.id)) return false;
          seenIds.add(m.id);
          return true;
        });
        return [...uniqueOlder, ...prev];
      });
      setNext(rsp.body.next);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className={cn("flex h-[89vh] flex-col lg:w-2/3", className)}>
      <ChatHeader
        chatName={getFirstName(
          user?.email === room.passenger_email
            ? room.driver_fullname
            : room.passenger_fullname,
        )}
        chatDetails={room.request_book_id}
        avatar="/svgs/user.svg"
        phoneNumber={
          user?.email === room.passenger_email
            ? (room.driver_phone ?? "")
            : (room.passenger_phone ?? "")
        }
      />
      <div
        ref={containerRef}
        className="flex flex-1 flex-col-reverse overflow-y-auto bg-white p-4"
      >
        {next && (
          <div className="mb-2 flex justify-center">
            <button
              onClick={loadMoreMessages}
              disabled={isPending}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:opacity-50"
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Load More"
              )}
            </button>
          </div>
        )}
        {sortedMessages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>
      <MessageInput
        chatRoomId={String(room.id)}
        existingMessages={sortedMessages}
        onMessageSent={async () => {
          if (next) {
            try {
              const rsp = await getChatRoomMessagesApi(
                String(room.id),
                Number(searchParams.get("page") || 1),
              );

              if (!rsp.ok) return;

              const newPageMessages = rsp.body.results.map((msg) =>
                mapChatMessageToUI(msg, room.passenger_email),
              );

              setMessages((prev) => {
                const msgMap = new Map(prev.map((m) => [String(m.id), m]));
                newPageMessages.forEach((m) => msgMap.set(String(m.id), m));
                return Array.from(msgMap.values());
              });

              setNext(rsp.body.next);
            } catch (err) {
              console.error("Failed to fetch next page after send", err);
            }
          }
        }}
      />
    </div>
  );
}
