"use client";

import Image from "next/image";
import BackButton from "@/components/ui/buttons/back-button";
import { Badge } from "@/components/ui/badge";
import { StatusColorsMap } from "@/helpers/status";
import { formatLabel } from "@/helpers/string";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  chatName: string;
  chatDetails: string;
  avatar: string;
}

export default function ChatHeader({
  chatName,
  chatDetails,
  avatar,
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
          <Badge
            className={cn(
              "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
              StatusColorsMap[
                chatDetails.toLowerCase() as keyof typeof StatusColorsMap
              ],
            )}
          >
            {formatLabel(chatDetails)}
          </Badge>
        </div>
      </div>
      {/* <CallOptionsDialog
        onAppCall={handleAppCall}
        onPhoneCall={handlePhoneCall}
      >
        <button className="text-blue-600 hover:text-blue-800">
          <PhoneIcon size={24} />
        </button>
      </CallOptionsDialog> */}
    </div>
  );
}
