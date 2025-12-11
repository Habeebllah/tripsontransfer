"use client";

import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  unreadCount: number;
  avatar: string;
  lastMessageStatus: "sent" | "read";
}

interface ChatListProps {
  className?: string;
}

const dummyConversations: Conversation[] = [
  {
    id: "1",
    name: "Mike Monair",
    lastMessage: "Please let me know if you have any issue",
    unreadCount: 1,
    avatar: "/images/users/mike.png",
    lastMessageStatus: "sent",
  },
  {
    id: "2",
    name: "Angela Wani",
    lastMessage: "Thank you!",
    unreadCount: 0,
    avatar: "/images/users/angela.png",
    lastMessageStatus: "read",
  },
  {
    id: "3",
    name: "Jonathan Man",
    lastMessage: "Interested! Will let you know later b...",
    unreadCount: 0,
    avatar: "/images/users/jonathan.png",
    lastMessageStatus: "read",
  },
];

export default function ChatList({ className }: ChatListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  useEffect(() => {
    const chatId = searchParams.get("chat");
    setSelectedChatId(chatId);
  }, [searchParams]);

  const handleChatSelect = (conversationId: string) => {
    router.push(`/carrier/chat?chat=${conversationId}`);
  };

  return (
    <div className={`border-r border-gray-200 md:block md:w-1/3 ${className}`}>
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-xl font-semibold">Chat</h2>
      </div>
      <div className="overflow-y-auto">
        {dummyConversations.map((conversation) => (
          <div
            key={conversation.id}
            className={`flex cursor-pointer items-center p-4 hover:bg-gray-50 ${
              selectedChatId === conversation.id ? "bg-blue-50" : ""
            }`}
            onClick={() => handleChatSelect(conversation.id)}
          >
            <div className="relative mr-3 size-10 overflow-hidden rounded-full">
              <Image
                src={conversation.avatar}
                alt={conversation.name}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="grow">
              <h3 className="font-medium">{conversation.name}</h3>
              <p className="w-[180px] truncate text-sm text-gray-500">
                {conversation.lastMessage}
              </p>
            </div>
            {conversation.unreadCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {conversation.unreadCount}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
