"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon, LatLngExpression } from "leaflet";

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

export default function DirectionMap({
  pickupLocation: initialPickupLocation,
}: DirectionMapProps) {
  const [pickupLocation, setPickupLocation] = useState<
    { lat: number; lng: number } | undefined
  >(initialPickupLocation);

  // Updated destination to a known valid location in Sylhet, Bangladesh
  const destinationLocation = React.useMemo(
    () => ({ lat: 24.8967, lng: 91.8712 }), // Example: Sylhet Rail Station
    [],
  );

  useEffect(() => {
    if (!initialPickupLocation || (initialPickupLocation.lat === 0 && initialPickupLocation.lng === 0)) {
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

  if (!pickupLocation) {
    return <div>Loading map...</div>;
  }

  const routePolyline: LatLngExpression[] = [
    [pickupLocation.lat, pickupLocation.lng],
    [destinationLocation.lat, destinationLocation.lng],
  ];

  return (
    <div className="relative h-screen w-full">
      <MapContainer
        center={[pickupLocation.lat, pickupLocation.lng]} // Center the map on the pickup location
        zoom={13}
        scrollWheelZoom={false}
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[pickupLocation.lat, pickupLocation.lng]} icon={defaultIcon} />
        <Marker position={[destinationLocation.lat, destinationLocation.lng]} icon={defaultIcon} />
        <Polyline positions={routePolyline} pathOptions={{ color: "green", weight: 5 }} />
      </MapContainer>

      <div className="absolute top-0 right-0 left-0 rounded-b-2xl bg-[#1A004B] p-4 text-white">
        <div className="mb-2 flex items-center">
          <svg
            className="mr-2 h-6 w-6 rotate-90"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414L7 9.586V7a1 1 0 10-2 0v4a1 1 0 001 1h4a1 1 0 100-2H7.414l1.293-1.293z"
              clipRule="evenodd"
            ></path>
          </svg>
          <div>
            <div className="text-lg font-bold">Sylhet Khajanchibari School</div>
            <div className="text-sm text-gray-400">toward Hawapara Gate rd</div>
          </div>
        </div>
        <div className="flex items-center text-sm">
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
          <span>Pickup at Nayasharak Point</span>
        </div>
        <div className="ml-5 text-xs text-gray-400">
          2 mins (800 meters) away
        </div>
        <div className="mt-2 flex justify-center">
          <svg
            className="h-5 w-5"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            ></path>
          </svg>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4 shadow-lg">
        <div className="mb-2 flex justify-center">
          <div className="h-1 w-10 rounded-full bg-gray-300"></div>
        </div>
        <div className="mb-1 text-lg font-bold">Going For Picking Up</div>
        <div className="flex items-center text-sm text-gray-600">
          <svg
            className="mr-1 h-4 w-4 text-yellow-500"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l3 3a1 1 0 001.414-1.414L11 9.586V6z"
              clipRule="evenodd"
            ></path>
          </svg>
          Estimated time of Arrival:{" "}
          <span className="ml-1 font-semibold text-yellow-500">2:45</span>
        </div>
      </div>
    </div>
  );
}
