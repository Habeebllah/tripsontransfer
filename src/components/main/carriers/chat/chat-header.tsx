"use client";

import Image from "next/image";
import { PhoneIcon } from "lucide-react"; // Assuming lucide-react is installed for icons
import CallOptionsDialog from "./call-options-dialog";
import BackButton from "@/components/ui/buttons/back-button";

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
  const handleAppCall = () => {
    console.log("Initiating app call...");
    // Implement app call logic here
  };

  const handlePhoneCall = () => {
    console.log("Initiating phone call...");
    // Implement phone call logic here
  };

  return (
    <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4">
      <div className="flex items-center">
        <BackButton />
        <div className="relative mr-3 h-10 w-10 overflow-hidden rounded-full">
          <Image src={avatar} alt={chatName} layout="fill" objectFit="cover" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{chatName}</h3>
          <p className="text-sm text-gray-500">{chatDetails}</p>
        </div>
      </div>
      <CallOptionsDialog
        onAppCall={handleAppCall}
        onPhoneCall={handlePhoneCall}
      >
        <button className="text-blue-600 hover:text-blue-800">
          <PhoneIcon size={24} />
        </button>
      </CallOptionsDialog>
    </div>
  );
}
