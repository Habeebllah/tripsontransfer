"use client";

import React, { useEffect, useState } from "react";
import useTimeLeft from "@/hooks/use-time-left";
import { Clock4 } from "lucide-react";
import BaseButton from "@/components/ui/buttons/base-button";
import { Map } from "@vis.gl/react-google-maps";
import Direction from "@/components/ui/widgets/map/direction";

interface DirectionMapProps {
  rideId: string;
  pickupLocation: { lat: number; lng: number };
}

export default function DestinationDirectionMap({
  pickupLocation: initialPickupLocation,
}: DirectionMapProps) {
  const [pickupLocation, setPickupLocation] = useState<
    { lat: number; lng: number } | undefined
  >(initialPickupLocation);
  const [hasArrived, setHasArrived] = useState(false);

  const estimatedTimeInSeconds = 60;
  const { timeLeft, formatCountDownTime:formatTime } = useTimeLeft(estimatedTimeInSeconds);

  useEffect(() => {
    if (
      !initialPickupLocation ||
      (initialPickupLocation.lat === 0 && initialPickupLocation.lng === 0)
    ) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setPickupLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            });
          },
          (error) => {
            console.error("Error getting user's location:", error);

            setPickupLocation(pickupLocation);
          },
        );
      } else {
        console.warn("Geolocation is not supported by this browser.");

        setPickupLocation(pickupLocation);
      }
    }
  }, [initialPickupLocation, pickupLocation]);

  useEffect(() => {
    if (timeLeft === 0 && !hasArrived) {
      setHasArrived(true);
      if (pickupLocation) {
        // Move the driver's current location to the pickup location
        setPickupLocation(pickupLocation);
      }
    }
  }, [timeLeft, hasArrived, pickupLocation]);

  if (!pickupLocation) {
    return <div>Loading map...</div>;
  }

  return (
    <div className="relative h-screen w-full">
      <div className="h-full w-full">
        <Map
          center={pickupLocation}
          defaultZoom={10}
          mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAPID}
          fullscreenControl={false}
        >
          <Direction />
        </Map>
      </div>

      {!hasArrived ? (
        <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4 shadow-lg">
          <div className="mb-2 flex justify-center">
            <div className="h-1 w-10 rounded-full bg-gray-300"></div>
          </div>
          <h3 className="mb-1 text-lg font-bold">Going to destination</h3>
          <div className="text-Grey-500 flex items-center text-sm">
            Estimated time of Arrival:{" "}
            <span className="bg-Yellow-50 flex-center text-Grey-900 ml-1 gap-2 rounded-full px-2 py-1 text-sm font-semibold">
              <Clock4 className="text-Yellow-500 size-4" />
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      ) : (
        <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4 shadow-lg">
          <div className="mb-2 flex justify-center">
            <div className="h-1 w-10 rounded-full bg-gray-300"></div>
          </div>
          <h3 className="text-grey-900 mb-1 text-xl font-semibold">
            You have arrived at destination
          </h3>
          <p className="text-grey-500 mb-4 text-sm font-normal">
            Great, tap &quot;Arrived at destination&quot; to end this trip.
          </p>
          <div className="w-full">
            <BaseButton
              href={`/carrier/rides/${"BK-2025-001246"}`}
              className="bg-Grey-900! hover:bg-Grey-900/70! block"
            >
              Arrived at destination
            </BaseButton>
          </div>
        </div>
      )}
    </div>
  );
}
