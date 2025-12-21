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

interface ChatWindowProps {
  room: ChatRequestRoomDetail;
  messages: UIMessage[];
  className?: string;
  initialNext: number | null;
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

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages(initialMessages);
    setNext(initialNext);
  }, [room.id, initialMessages, initialNext]);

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
      const rsp = await getChatRoomMessagesApi(String(room.id), page);

      if (!rsp.ok) return;

      const olderMessages = rsp.body.results.map((msg) =>
        mapChatMessageToUI(msg, room.passenger_email),
      );

      setMessages((prev) => [...olderMessages, ...prev]);
      setNext(rsp.body.next);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className={cn("flex h-[89vh] flex-col lg:w-2/3", className)}>
      <ChatHeader
        chatName={room.passenger_fullname}
        chatDetails={room.request_status}
        avatar="/svgs/user.svg"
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
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>
      <MessageInput
        chatRoomId={String(room.id)}
        existingMessages={messages}
        onMessageSent={(newMsg: UIMessage) =>
          setMessages((prev) => [...prev, newMsg])
        }
      />
    </div>
  );
}
