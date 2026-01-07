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
import { useCallback, useEffect, useRef, useState } from "react";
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

  // Keep marker references so they can be cleaned up
  const startMarkerRef = useRef<google.maps.Marker | null>(null);
  const endMarkerRef = useRef<google.maps.Marker | null>(null);

  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map) return;

    // Remove old markers
    startMarkerRef.current?.setMap(null);
    endMarkerRef.current?.setMap(null);

    if (from && to && from.trim() && to.trim()) {
      directionsService
        .route({
          origin: from,
          destination: to,
          travelMode: google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true,
        })
        .then((response) => {
          const route = response.routes[0];
          const leg = route.legs[0];

          setRoutes(response.routes);
          directionsRenderer.setMap(map);
          directionsRenderer.setDirections(response);

          // A marker (green)
          startMarkerRef.current = new google.maps.Marker({
            position: leg.start_location,
            map,
            label: "A",
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: "#028b1e",
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            },
          });

          // B marker (red)
          endMarkerRef.current = new google.maps.Marker({
            position: leg.end_location,
            map,
            label: "B",
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: "#bf2424",
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            },
          });

          setDistance(leg.distance?.text || "");
          setDuration(leg.duration?.text ?? "");
        })
        .catch(() => {
          directionsRenderer.setDirections(null);
          setRoutes([]);
          setDistance("");
          setDuration("");
        });
    } else {
      directionsRenderer.setDirections(null);
      setRoutes([]);
      setDistance("");
      setDuration("");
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

  useEffect(() => {
    if (!routesLib) return;

    setDirectionsService(new routesLib.DirectionsService());

    setDirectionsRenderer(
      new routesLib.DirectionsRenderer({
        suppressMarkers: true,
      }),
    );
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
        reuseMaps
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
