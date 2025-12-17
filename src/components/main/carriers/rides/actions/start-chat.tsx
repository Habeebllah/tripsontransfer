"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import ChatIcon from "../../sidebar/icons/chat-icon";
import { createChatRoomAction } from "@/lib/actions/chat.action";
import { handleError } from "@/helpers/status";
import { Loader2 } from "lucide-react";

type StartChatProps = {
  request_type: RequestType;
  request_id: number;
  offer_id: number;
};

export default function StartChat({
  request_type,
  request_id,
  offer_id,
}: StartChatProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleStartChat = () => {
    startTransition(async () => {
      try {
        const res = await createChatRoomAction({
          request_type,
          request_id,
          offer_id,
        });

        if (res.error) {
          handleError(res.message);
          return;
        }

        router.push(`/carrier/chat?chat=${res.data?.id}`);
      } catch (error) {
        console.error("Unexpected error creating chat room:", error);
        handleError("Something went wrong. Please try again.");
      }
    });
  };

  return (
    <button
      onClick={handleStartChat}
      disabled={isPending}
      className="flex-center border-Grey-100 bg-Aqua-300 size-10 rounded-full border text-white disabled:opacity-50"
    >
      {isPending?<Loader2 className="text-white animate-spin size-5" />:<ChatIcon />}
    </button>
  );
}
