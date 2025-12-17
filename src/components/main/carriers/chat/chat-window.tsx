"use client";
import ChatHeader from "./chat-header";
import { cn } from "@/lib/utils";
import MessageInput from "./message-input";
import { UIMessage } from "@/lib/mappers/chat";
import { useEffect, useRef, useState } from "react";
import ChatMessage from "./chat-message";
import { createChatRoomMessageReadAction } from "@/lib/actions/chat.action";
import { useRouter } from "next/navigation";

interface ChatWindowProps {
  room: ChatRequestRoomDetail;
  messages: UIMessage[];
  className?: string;
}

export default function ChatWindow({
  room,
  messages: initialMessages,
  className,
}: ChatWindowProps) {
  const { refresh } = useRouter();
  const [messages, setMessages] = useState<UIMessage[]>(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    createChatRoomMessageReadAction(String(room.id));
    refresh();
  }, [room.id, refresh]);

  return (
    <div className={cn("flex h-[89vh] flex-col lg:w-2/3", className)}>
      <ChatHeader
        chatName={room.passenger_fullname}
        chatDetails={room.request_status}
        avatar="/svgs/user.svg"
      />
      <div className="flex-1 overflow-y-auto bg-white p-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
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
