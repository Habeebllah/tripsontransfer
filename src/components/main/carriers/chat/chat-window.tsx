"use client";

import { useState, useEffect, useRef } from "react";
import ChatHeader from "./chat-header";
import ChatMessage from "./chat-message";
import SendIcon from "@/components/icons/send-icon";
import { dummyMessages } from "@/mocks/chat";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
  conversationId: string;
  chatName: string;
  chatDetails: string;
  avatar: string;
  className?: string;
}

const quickMessages = [
  "Thanks! I'll be waiting outside",
  "I'm running 2 minutes late",
  "Could you wait a moment?",
  "Where exactly are you?",
  "I'm wearing a blue jacket",
];

export default function ChatWindow({
  conversationId,
  chatName,
  chatDetails,
  avatar,
  className,
}: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages(dummyMessages[conversationId] || []);
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg: Message = {
        id: `msg${messages.length + 1}`,
        sender: "user",
        content: newMessage.trim(),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "sent",
      };
      setMessages((prev) => [...prev, newMsg]);
      setNewMessage("");
    }
  };

  const handleQuickMessage = (message: string) => {
    const newMsg: Message = {
      id: `msg${messages.length + 1}`,
      sender: "user",
      content: message,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "sent",
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className={cn("flex h-[89vh] w-2/3 flex-col", className)}>
      <ChatHeader
        chatName={chatName}
        chatDetails={chatDetails}
        avatar={avatar}
      />
      <div className="flex-1 overflow-y-auto bg-white p-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="border-t border-gray-200 bg-white p-4">
        {messages.length === 0 && (
          <div className="mb-4">
            <h4 className="text-Grey-600 mb-2 text-sm font-normal">
              Quick messages:
            </h4>
            <div className="flex flex-wrap gap-2">
              {quickMessages.map((msg, index) => (
                <button
                  key={index}
                  className="border-Grey-100 text-Grey-800 rounded-full border px-3 py-1 text-sm font-normal hover:bg-gray-200"
                  onClick={() => handleQuickMessage(msg)}
                >
                  {msg}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex items-center">
          <input
            type="text"
            className="focus:ring-Aqua-300 border-Grey-100 flex-1 rounded-full border px-2 py-3 text-sm focus:ring-1 focus:outline-none"
            placeholder="Write messages..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleSendMessage();
              }
            }}
          />
          <button
            className="bg-Aqua-300 hover:bg-Aqua-300 ml-2 rounded-full p-2 text-white"
            onClick={handleSendMessage}
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
