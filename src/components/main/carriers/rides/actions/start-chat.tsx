"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import ChatIcon from "../../sidebar/icons/chat-icon";
import { createChatRoomAction } from "@/lib/actions/chat.action";
import { handleError } from "@/helpers/status";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type StartChatProps = {
  request_type: RequestType;
  request_id: number;
  offer_id: number;
  title?: string;
  className?: string;
  showTitle?: boolean;
  type: "passenger" | "carrier";
};

export default function StartChat({
  request_type,
  request_id,
  offer_id,
  title,
  showTitle = false,
  className = "flex-center border-Grey-100 bg-Aqua-300 size-10 rounded-full border text-white disabled:opacity-50",
  type,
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

        const redirectUrl =
          type === "carrier"
            ? `/carrier/chat?chat=${res.data?.id}`
            : `/user/chat?chat=${res.data?.id}`;

        router.push(redirectUrl);
      } catch (error) {
        console.error("Unexpected error creating chat room:", error);
        handleError("Something went wrong. Please try again.");
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleStartChat}
      disabled={isPending}
      className={cn("", className)}
    >
      {isPending ? (
        <Loader2 className="size-5 animate-spin text-inherit" />
      ) : (
        <>
          <ChatIcon />
          {showTitle && <span>{title}</span>}
        </>
      )}
    </button>
  );
}
