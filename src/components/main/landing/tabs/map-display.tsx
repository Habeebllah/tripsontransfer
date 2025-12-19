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
import { useBooking } from "@/context/booking-context";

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
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const { setDistance, setDuration } = useBooking();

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
          setDistance(response.routes[0].legs[0].distance?.text || "");
          setDuration(response.routes[0].legs[0].duration?.text ?? "");
        })
        .catch(() => {
          // console.error("Directions request failed:", error);
          directionsRenderer.setDirections(null);
          setRoutes([]);
          setDistance(""); // Clear distance on error
          setDuration(""); // Clear duration on error
        });
    } else {
      directionsRenderer.setDirections(null);
      setRoutes([]);
      setDistance(""); // Clear distance if origin/destination are empty
      setDuration(""); // Clear duration on error
    }
  }, [
    directionsService,
    directionsRenderer,
    map,
    from,
    to,
    setDistance,
    setDuration,
  ]);

  const handleRouteChange = (index: number) => {
    if (!directionsRenderer || !routes[index]) return;

    setSelectedRouteIndex(index);
    directionsRenderer.setRouteIndex(index);

    setDistance(routes[index].legs[0].distance?.text ?? "");
  };

  if (!routes.length) return null;

  return (
    <div className="absolute top-3 right-3 z-10 hidden w-64 rounded-lg bg-white shadow-lg md:block">
      <div className="border-b px-3 py-2 text-sm font-semibold">
        Choose Route
      </div>

      <div className="max-h-48 overflow-y-auto">
        {routes.map((route, index) => {
          const leg = route.legs[0];

          return (
            <button
              key={index}
              onClick={() => handleRouteChange(index)}
              className={cn(
                "flex w-full flex-col gap-1 px-3 py-2 text-left text-sm hover:bg-gray-100",
                selectedRouteIndex === index &&
                  "bg-blue-50 ring-1 ring-blue-400",
              )}
            >
              <span className="font-medium">
                {index === 0 ? "Fastest Route" : `Alternative ${index}`}
              </span>

              <span className="text-xs text-gray-600">
                {leg.duration?.text} • {leg.distance?.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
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
        "relative order-1 h-[250px] w-full max-w-full border bg-gray-200 lg:order-2 lg:h-full lg:rounded-2xl",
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
