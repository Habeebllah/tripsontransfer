"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon, LatLngExpression } from "leaflet";
import useTimeLeft from "@/hooks/use-time-left";
import { ArrowUpFromDot, Clock4 } from "lucide-react";
import BaseButton from "@/components/ui/buttons/base-button";

const defaultIcon = new Icon({
  iconUrl: "/images/marker-icon.png",
  shadowUrl: "/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Set default icon for Leaflet
if (typeof window !== "undefined") {
  Object.defineProperty(Icon.Default, "imagePath", {
    get: function () {
      return undefined;
    },
  });
  Icon.Default.mergeOptions({
    iconRetinaUrl: defaultIcon.options.iconUrl,
    iconUrl: defaultIcon.options.iconUrl,
    shadowUrl: defaultIcon.options.shadowUrl,
  });
}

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
  const { timeLeft, formatTime } = useTimeLeft(estimatedTimeInSeconds);

  // Updated destination to a known valid location in Sylhet, Bangladesh
  const destinationLocation = React.useMemo(
    () => ({ lat: 24.8967, lng: 91.8712 }), // Example: Sylhet Rail Station
    [],
  );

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
            // Fallback to a default location if geolocation fails
            setPickupLocation({ lat: 23.8103, lng: 90.4125 }); // Dhaka, Bangladesh
          },
        );
      } else {
        console.warn("Geolocation is not supported by this browser.");
        // Fallback to a default location if geolocation is not supported
        setPickupLocation({ lat: 23.8103, lng: 90.4125 }); // Dhaka, Bangladesh
      }
    }
  }, [initialPickupLocation]);

  useEffect(() => {
    if (timeLeft === 0 && !hasArrived) {
      setHasArrived(true);
      if (pickupLocation) {
        // Move the driver's current location to the pickup location
        setPickupLocation(destinationLocation);
      }
    }
  }, [timeLeft, hasArrived, destinationLocation, pickupLocation]);

  if (!pickupLocation) {
    return <div>Loading map...</div>;
  }

  const routePolyline: LatLngExpression[] = [
    [pickupLocation.lat, pickupLocation.lng],
    [destinationLocation.lat, destinationLocation.lng],
  ];

  return (
    <div className="relative h-screen w-full">
      <div className="mb-4 rounded-2xl bg-[#1A004B] p-4 text-white">
        <div className="mb-2 flex items-start gap-3">
          <div className="col-center gap-2">
            <ArrowUpFromDot />
            <span className="text-sm font-bold">150 ft.</span>
          </div>
          <div>
            <h4 className="text-lg font-bold">Sylhet Khajanchibari School</h4>
            <p className="text-sm text-gray-400">toward Hawapara Gate rd</p>
            <div className="mt-5 flex items-center text-sm">
              <svg
                className="mr-1 h-4 w-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <div className="col-start">
                <span>Pickup at Nayasharak Point</span>
                <span className="text-Grey-100 text-xs">
                  2 mins (800 meters) away
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MapContainer
        center={[pickupLocation.lat, pickupLocation.lng]}
        zoom={13}
        scrollWheelZoom={false}
        className="z-0 h-[50%] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={[pickupLocation.lat, pickupLocation.lng]}
          icon={defaultIcon}
        />
        <Marker
          position={[destinationLocation.lat, destinationLocation.lng]}
          icon={defaultIcon}
        />
        <Polyline
          positions={routePolyline}
          pathOptions={{ color: "green", weight: 5 }}
        />
      </MapContainer>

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
