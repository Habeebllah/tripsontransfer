"use client";

import Image from "next/image";
import { Check, CheckCheck } from "lucide-react";
import { UIMessage } from "@/lib/mappers/chat";

interface ChatMessageProps {
  message: UIMessage;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`mb-4 flex items-end ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && message.avatar && (
        <div className="relative mr-2 h-8 w-8 overflow-hidden rounded-full">
          <Image
            src={message.avatar}
            alt="Sender Avatar"
            layout="fill"
            objectFit="cover"
          />
        </div>
      )}
      <div
        className={`max-w-[70%] rounded-lg p-3 ${
          isUser
            ? "bg-Aqua-300 rounded-br-none text-white"
            : "bg-Grey-10 rounded-bl-none"
        }`}
      >
        <p className="text-sm">{message.content}</p>
        <div
          className={`mt-1 flex items-center text-xs ${
            isUser ? "text-blue-200" : "text-gray-500"
          }`}
        >
          <span>{message.timestamp}</span>
          {isUser && message.status === "sent" && (
            <Check size={14} className="ml-1" />
          )}
          {isUser && message.status === "read" && (
            <CheckCheck size={14} className="ml-1 text-blue-300" />
          )}
        </div>
      </div>
    </div>
  );
}
