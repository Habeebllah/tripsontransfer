"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";


export default function ConfirmedModal({ id }: { id: string }) {
  const router = useRouter();

  const handleDirectionToPickup = (rideId: string) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("Location access granted:", position.coords);
          router.push(`/carrier/rides/${rideId}/pickup-direction`);
        },
        (error) => {
          console.error("Error getting location:", error);
          showToast(
            "Location permission denied. Please enable location services to use this feature.",
            "error"
          );
        },
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      alert(
        "Geolocation is not supported by your browser. Please use a different browser or device.",
      );
    }
  };

  return (
    <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4">
      <div className="col-start gap-2">
        <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
          Where are you now?
        </h2>
        <p className="text-Grey-400 text-sm font-normal md:text-base">
          Get directions to the pickup location or confirm that you have arrived
        </p>
      </div>
      <div className="flex-between w-full gap-4">
        <BaseButton
          href={`/carrier/rides/${"BK-2025-001234"}`}
          className="!bg-Grey-900 hover:!bg-Grey-900/70"
        >
          At pickup location
        </BaseButton>
        <BaseButton
          className="!text-Grey-900 border-Grey-100 border !bg-white"
          onClick={() => handleDirectionToPickup(id)}
        >
          Direction to pickup
        </BaseButton>
      </div>
    </div>
  );
}
