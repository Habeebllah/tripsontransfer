"use client";

import { useEffect, useState } from "react";
import { showToast } from "@/lib/toast";
import DirectionMap from "../direction-map";
import { startTripRequestAction } from "@/lib/actions/ride-status.action";
import { rideRequestTypeMap } from "@/mocks/constants";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";

type Props = {
  rideId: string;
  pickupAddress: string;
  dropoffAddress?: string;
  mode: "pickup";
  request_id?: string;
  offer_type?: string;
};

export default function MapWrapperClient({
  rideId,
  pickupAddress,
  dropoffAddress,
  mode,
  request_id,
  offer_type,
}: Props) {
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { refresh, push } = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartTrip = async () => {
    setIsSubmitting(true);
    try {
      const rsp = await startTripRequestAction(String(request_id), {
        request_type: rideRequestTypeMap[offer_type as RequestType],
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

  /* ---------------- Get current location ---------------- */
  useEffect(() => {
    if (mode !== "pickup") {
      setFrom(pickupAddress);
      setTo(dropoffAddress ?? "");
      setLoading(false);
      return;
    }

    if (!navigator.geolocation) {
      showToast("Geolocation not supported", "error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          const geocoder = new google.maps.Geocoder();
          const res = await geocoder.geocode({
            location: { lat, lng },
          });

          const nearestAddress = res.results?.[0]?.formatted_address;

          if (!nearestAddress) {
            showToast("Unable to detect your location", "error");
            return;
          }

          setFrom(nearestAddress);
          setTo(pickupAddress);
        } catch {
          showToast("Failed to get current location", "error");
        } finally {
          setLoading(false);
        }
      },
      () => {
        showToast("Location permission denied", "error");
        setLoading(false);
      },
      { enableHighAccuracy: true },
    );
  }, [mode, pickupAddress, dropoffAddress]);

  if (loading || !from || !to) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <p className="text-sm text-gray-500">Loading map…</p>
      </div>
    );
  }

  return (
    <DirectionMap
      rideId={rideId}
      from={from}
      to={to}
      handleStartTrip={handleStartTrip}
      isSubmitting={isSubmitting}
    />
  );
}
