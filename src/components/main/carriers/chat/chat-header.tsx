"use client";

import Image from "next/image";
import BackButton from "@/components/ui/buttons/back-button";
import { cn } from "@/lib/utils";
import RenderCallDialog from "@/components/ui/widgets/render-call-dialog";

interface ChatHeaderProps {
  chatName: string;
  chatDetails: string;
  avatar: string;
  phoneNumber: string;
}

export default function ChatHeader({
  chatName,
  chatDetails,
  avatar,
  phoneNumber,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4">
      <div className="flex items-center">
        <BackButton />
        <div className="relative mr-3 h-10 w-10 overflow-hidden rounded-full">
          <Image src={avatar} alt={chatName} layout="fill" objectFit="cover" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{chatName}</h3>
          <span
            className={cn(
              "rounded-lg px-2 py-1 text-xs font-semibold uppercase",
            )}
          >
            {chatDetails}
          </span>
        </div>
      </div>
      <RenderCallDialog phoneNumber={phoneNumber ?? ""} showPhone={true} />
    </div>
  );
}
