"use client";

import CallOptionsDialog from "@/components/main/carriers/chat/call-options-dialog";
import { Phone } from "lucide-react";

type RenderCallDialogProps = {
  phoneNumber: string;
};

export default function RenderCallDialog({
  phoneNumber,
}: RenderCallDialogProps) {
  const handleAppCall = () => {
    console.log("Initiating app call...");
    // Implement app call logic here
  };

  const handlePhoneCall = () => {
    if (!phoneNumber) return;

    // Redirect to phone dialer
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <CallOptionsDialog onAppCall={handleAppCall} onPhoneCall={handlePhoneCall}>
      <button className="flex-center border-Aqua-25 text-Aqua-300 size-10 rounded-full border bg-white">
        <Phone className="size-5" />
      </button>
    </CallOptionsDialog>
  );
}
