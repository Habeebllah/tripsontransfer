"use client";

import { useState, useTransition } from "react";
import SendIcon from "@/components/icons/send-icon";
import { createChatRoomMessageAction } from "@/lib/actions/chat.action";
import { handleError } from "@/helpers/status";
import type { UIMessage } from "@/lib/mappers/chat";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuthentication } from "@/context/authenticaion-context";

interface MessageInputProps {
  chatRoomId: string;
  existingMessages: UIMessage[];
  onMessageSent: () => Promise<void>;
}

const PASSNGER_QUICK_CHATS = [
  "I am waiting for you.",
  "Good Afternoon ",
  "Good Morning ",
  "Good Evening ",
  "Where are you now?",
  "How soon are you reaching here?",
  "I am standing on the road.",
];
const DRIVER_QUICK_CHATS = [
  "Good Morning.",
  "Good Afternoon.",
  "Good Evening.",
  "Hi.",
  "I am your TripsOnTransfer assigned driver for this your ride/trip.",
  "I am on my way to your location.",
  "I am close by.",
  "You will see me shortly ",
  "I have arrived here.",
  "Where are you, I am here now",
  "I am here now",
  "I am in traffic, so there will be a little delay.",
];

export default function MessageInput({
  chatRoomId,
  existingMessages,
  onMessageSent,
}: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const { refresh } = useRouter();
  const { user } = useAuthentication();
  const isCarrier = user && user.carrier_profile_completed;
  const quickMessages = isCarrier ? DRIVER_QUICK_CHATS : PASSNGER_QUICK_CHATS;

  const sendMessage = (content?: string) => {
    const msg = content ?? message;
    if (!msg.trim()) return;

    startTransition(async () => {
      try {
        const res = await createChatRoomMessageAction(chatRoomId, {
          content: msg,
        });

        if (res.error) {
          handleError(res.message);
          return;
        }

        setMessage("");

        if (!res.data) return;

        refresh();
        await onMessageSent();
      } catch {
        handleError("Failed to send message");
      }
    });
  };

  return (
    <div className="w-full border-t border-gray-200 bg-white p-4">
      {/* Quick messages */}
      {existingMessages.length === 0 && (
        <div className="mb-3">
          <h4 className="text-Grey-600 mb-2 text-sm font-normal">
            Quick messages:
          </h4>
          <div className="flex flex-wrap gap-2">
            {quickMessages.map((msg, index) => (
              <button
                key={index}
                className="border-Grey-100 text-Grey-800 rounded-full border px-3 py-1 text-sm font-normal hover:bg-gray-200"
                onClick={() => sendMessage(msg)}
              >
                {msg}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input and send button */}
      <div className="flex items-center">
        <input
          className="focus:ring-Aqua-300 border-Grey-100 flex-1 rounded-full border px-2 py-3 text-sm focus:ring-1 focus:outline-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write message..."
          onKeyPress={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          onClick={() => sendMessage()}
          disabled={isPending}
          className="bg-Aqua-300 flex-center ml-2 size-10 rounded-full p-2 text-white"
        >
          {isPending ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <SendIcon />
          )}
        </button>
      </div>
    </div>
  );
}
