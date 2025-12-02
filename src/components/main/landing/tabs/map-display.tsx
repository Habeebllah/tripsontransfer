"use client";

import { cn } from "@/lib/utils";
import { INITIAL_CAMERA } from "@/mocks/constants";
import {
  Map,
  useMapsLibrary,
  useMap,
  MapCameraProps,
  MapCameraChangedEvent,
} from "@vis.gl/react-google-maps";
import { useCallback, useEffect, useState } from "react";
import { useBooking } from "@/context/booking-context"; // Import useBooking

type MapDisplayProps = {
  className?: string;
  from: string;
  to: string;
};

const DirectionsRendererComponent = ({
  directionsService,
  directionsRenderer,
  map,
  from,
  to,
}: {
  directionsService: google.maps.DirectionsService | null;
  directionsRenderer: google.maps.DirectionsRenderer | null;
  map: google.maps.Map | null;
  from?: string;
  to?: string;
}) => {
  const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
  console.log("🚀 ~ DirectionsRendererComponent ~ routes:", routes);
  const { setDistance } = useBooking(); // Get setDistance from booking context

  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map) return;

    if (from && to && from.trim() !== "" && to.trim() !== "") {
      directionsService
        .route({
          origin: from,
          destination: to,
          travelMode: google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true,
        })
        .then((response) => {
          setRoutes(response.routes);
          directionsRenderer.setMap(map);
          directionsRenderer.setDirections(response);
          setDistance(response.routes[0].legs[0].distance?.text || ""); // Set distance in context
        })
        .catch((error) => {
          console.error("Directions request failed:", error);
          directionsRenderer.setDirections(null);
          setRoutes([]);
          setDistance(""); // Clear distance on error
        });
    } else {
      directionsRenderer.setDirections(null);
      setRoutes([]);
      setDistance(""); // Clear distance if origin/destination are empty
    }
  }, [directionsService, directionsRenderer, map, from, to, setDistance]); // Added setDistance to dependencies

  return null;
};

export function MapDisplay({ className, from, to }: MapDisplayProps) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);
  const [cameraProps, setCameraProps] =
    useState<MapCameraProps>(INITIAL_CAMERA);
  const handleCameraChange = useCallback(
    (ev: MapCameraChangedEvent) => setCameraProps(ev.detail),
    [],
  );

  // Initialize DirectionsService and DirectionsRenderer
  useEffect(() => {
    if (!routesLib) return;
    setDirectionsService(new routesLib.DirectionsService());
    setDirectionsRenderer(new routesLib.DirectionsRenderer());
  }, [routesLib]);

  return (
    <div
      className={cn(
        "relative order-1 h-[400px] lg:h-full w-full max-w-full border bg-gray-200 lg:order-2 lg:rounded-2xl",
        className,
      )}
    >
      <Map
        {...cameraProps}
        onCameraChanged={handleCameraChange}
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAPID}
        fullscreenControl={false}
        reuseMaps={true}
      >
        <DirectionsRendererComponent
          directionsService={directionsService}
          directionsRenderer={directionsRenderer}
          map={map}
          from={from}
          to={to}
        />
      </Map>
    </div>
  );
}
