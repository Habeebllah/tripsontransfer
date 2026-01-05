"use client";

import CallOptionsDialog from "@/components/main/carriers/chat/call-options-dialog";
import { Device, Call } from "@twilio/voice-sdk";
import { Loader2, Mic, MicOff, Phone, PhoneOff, X } from "lucide-react";
import { useState } from "react";

type RenderCallDialogProps = {
  phoneNumber: string;
  showPhone?: boolean;
};

export default function RenderCallDialog({
  phoneNumber,
  showPhone = true,
}: RenderCallDialogProps) {
  const [callStatus, setCallStatus] = useState<
    "idle" | "initializing" | "ringing" | "connected" | "ended"
  >("idle");
  const [device, setDevice] = useState<Device | null>(null);
  const [activeCall, setActiveCall] = useState<Call | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const getMaskedNumber = (num: string) => {
    if (!num || num.length <= 4) return num;
    return "*".repeat(num.length - 4) + num.slice(-4);
  };

  const handleAppCall = async () => {
    if (!phoneNumber) return;
    setCallStatus("initializing");

    try {
      // 1. Fetch Access Token
      const response = await fetch("/api/voice/token", { method: "POST" });
      if (!response.ok) {
        throw new Error("Failed to fetch Twilio token");
      }
      const { token } = await response.json();

      // 2. Initialize Device
      // We create the device and register event listeners BEFORE connecting
      const newDevice = new Device(token, {
        codecPreferences: [Call.Codec.Opus, Call.Codec.PCMU],
      });

      newDevice.on("error", (error) => {
        console.error("Twilio Device Error:", error);
        setCallStatus("idle");
      });

      await newDevice.register();
      setDevice(newDevice);

      // 3. Connect Call
      const call = await newDevice.connect({ params: { To: phoneNumber } });

      call.on("accept", () => {
        setCallStatus("connected");
        setActiveCall(call);
      });

      call.on("disconnect", () => {
        setCallStatus((prev) => (prev === "idle" ? "idle" : "ended"));
        setActiveCall(null);
        setDevice(null);
        setTimeout(() => setCallStatus("idle"), 1500); // Reset after delay
      });

      call.on("error", (error) => {
        console.error("Call error:", error);
        setCallStatus("idle");
      });

      setCallStatus("ringing");
    } catch (error) {
      console.error("Failed to start call:", error);
      setCallStatus("idle");
    }
  };

  const handlePhoneCall = () => {
    if (!phoneNumber) return;

    // Redirect to phone dialer
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleHangup = () => {
    if (device) {
      device.disconnectAll();
    }
    setCallStatus("ended");
  };

  const toggleMute = () => {
    if (!activeCall) return;
    activeCall.mute(!isMuted);
    setIsMuted(!isMuted);
  };

  return (
    <>
      {showPhone && (
        <CallOptionsDialog
          onAppCall={handleAppCall}
          onPhoneCall={handlePhoneCall}
        >
          <button className="flex-center border-Aqua-25 text-Aqua-300 size-10 rounded-full border bg-white">
            <Phone className="size-5" />
          </button>
        </CallOptionsDialog>
      )}

      {/* Active Call Overlay */}
      {callStatus !== "idle" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl bg-white p-8 shadow-2xl">
            <button
              onClick={() => {
                if (device) device.disconnectAll();
                setCallStatus("idle");
              }}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-500"
            >
              <X className="size-5" />
            </button>
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-20 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Phone className="size-10" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {callStatus === "initializing" && "Connecting..."}
                {callStatus === "ringing" && "Calling..."}
                {callStatus === "connected" && "In Call"}
                {callStatus === "ended" && "Call Ended"}
              </h3>
              <p className="text-sm text-gray-500">{getMaskedNumber(phoneNumber)}</p>
            </div>

            <div className="flex items-center gap-6">
              {callStatus === "connected" && (
                <button
                  onClick={toggleMute}
                  className={`flex size-12 items-center justify-center rounded-full border transition-colors ${
                    isMuted
                      ? "border-red-100 bg-red-100 text-red-600"
                      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {isMuted ? <MicOff className="size-5" /> : <Mic className="size-5" />}
                </button>
              )}

              <button
                onClick={handleHangup}
                className="flex size-14 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-red-600 active:scale-95"
              >
                {callStatus === "initializing" ? <Loader2 className="size-6 animate-spin" /> : <PhoneOff className="size-6" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
