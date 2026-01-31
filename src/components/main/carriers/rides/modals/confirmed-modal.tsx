"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { handleError, handleSuccess } from "@/helpers/status";
import { startTripRequestAction } from "@/lib/actions/ride-status.action";
import { showToast } from "@/lib/toast";
import { rideRequestTypeMap } from "@/mocks/constants";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ConfirmedModal({ data }: { data: DriverOffer }) {
  const { push, refresh } = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartTrip = async () => {
    setIsSubmitting(true);
    try {
      const rsp = await startTripRequestAction(String(data.request_id), {
        request_type: rideRequestTypeMap[data.offer_type],
      });

      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, push, `/carrier/rides?tab=scheduled-rides`);
        refresh();
      }
    } catch (error) {
      console.error("Error during email sign up:", error);
      handleError("Something went wrong during email sign up.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDirectionToPickup = (rideId: string) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          push(
            `/carrier/rides/${rideId}/pickup-direction?offer_type=${data.offer_type}&request_id=${encodeURIComponent(data.request_id)}`,
          );
        },
        (error) => {
          console.error("Error getting location:", error);
          showToast(
            "Location permission denied. Please enable location services to use this feature.",
            "error",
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
          className="text-white! border-Grey-100 border bg-[#028b1e]! hover:bg-[#026914]!"
          onClick={() => handleDirectionToPickup(String(data.offer_id))}
        >
          Direction to pickup
        </BaseButton>
         <SubmitButton
          onClick={handleStartTrip}
          isSubmitting={isSubmitting}
          disabled={isSubmitting}
          className="bg-[#bf2424]! text-white! hover:bg-[#a61c1c]!"
        >
          At pickup location
        </SubmitButton>
      </div>
    </div>
  );
}
