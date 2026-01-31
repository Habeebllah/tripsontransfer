"use client";

import { useEffect, useState } from "react";
import { Car, Clock4 } from "lucide-react";
import {
  Map,
  AdvancedMarker,
  Pin,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { cn } from "@/lib/utils";
import DirectionHUD from "@/components/ui/widgets/map/direction-hud";
import SubmitButton from "@/components/ui/buttons/submit-button";

type DirectionMapProps = {
  rideId: string;
  from: string;
  to: string;
  handleStartTrip: () => Promise<void>;
  isSubmitting: boolean;
};

export default function DirectionMap({
  from,
  to,
  handleStartTrip,
  isSubmitting,
}: DirectionMapProps) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const geometryLib = useMapsLibrary("geometry");

  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);

  const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [hasArrived, setHasArrived] = useState(false);
  const [sheetCollapsed, setSheetCollapsed] = useState(false);

  const [vehiclePosition, setVehiclePosition] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [remainingDuration, setRemainingDuration] = useState(0);

  const [originLocation, setOriginLocation] =
    useState<google.maps.LatLng | null>(null);
  const [destinationLocation, setDestinationLocation] =
    useState<google.maps.LatLng | null>(null);

  /* ---------------- Init directions ---------------- */
  useEffect(() => {
    if (!routesLib || !geometryLib) return;

    setDirectionsService(new routesLib.DirectionsService());
    setDirectionsRenderer(
      new routesLib.DirectionsRenderer({
        suppressMarkers: true,
        polylineOptions: { strokeWeight: 5 },
      }),
    );
  }, [routesLib, geometryLib]);

  /* ---------------- Fetch routes & animate ---------------- */
  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map || !geometryLib)
      return;
    if (!from || !to) return;

    directionsService
      .route({
        origin: from,
        destination: to,
        travelMode: google.maps.TravelMode.DRIVING,
        provideRouteAlternatives: true,
      })
      .then((res) => {
        setRoutes(res.routes);
        directionsRenderer.setMap(map);
        directionsRenderer.setDirections(res);
        directionsRenderer.setRouteIndex(0);

        const leg = res.routes[0]?.legs[0];
        if (!leg) return;

        setOriginLocation(leg.start_location);
        setDestinationLocation(leg.end_location);

        const route = res.routes[0];
        const path = route.overview_path;
        const duration = leg.duration?.value ?? 0;
        setRemainingDuration(duration);

        /* -------- Vehicle animation -------- */
        let startTime: number;

        const animate = (timestamp: number) => {
          if (!startTime) startTime = timestamp;

          const elapsed = (timestamp - startTime) / 1000;
          const progress = elapsed / duration;

          if (progress >= 1) {
            setVehiclePosition(path[path.length - 1].toJSON());
            setHasArrived(true);
            return;
          }

          const index = progress * (path.length - 1);
          const fromIndex = Math.floor(index);
          const toIndex = Math.ceil(index);
          const fraction = index - fromIndex;

          const pos = geometryLib.spherical.interpolate(
            path[fromIndex],
            path[toIndex],
            fraction,
          );

          setVehiclePosition(pos.toJSON());
          requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);

        /* -------- ETA countdown -------- */
        const interval = setInterval(() => {
          setRemainingDuration((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        /* -------- Fit map -------- */
        const bounds = new google.maps.LatLngBounds();
        leg.steps.forEach((step) => {
          bounds.extend(step.start_location);
          bounds.extend(step.end_location);
        });

        map.fitBounds(bounds, {
          top: 100,
          bottom: 320,
          left: 50,
          right: 50,
        });
      });
  }, [directionsService, directionsRenderer, map, from, to, geometryLib]);

  /* ---------------- Route switching ---------------- */
  const handleSelectRoute = (index: number) => {
    if (!directionsRenderer) return;
    setActiveRouteIndex(index);
    directionsRenderer.setRouteIndex(index);
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const parts = [];
    if (hours > 0) {
      parts.push(String(hours).padStart(2, "0"));
    }
    parts.push(String(minutes).padStart(2, "0"));
    parts.push(String(remainingSeconds).padStart(2, "0"));

    return parts.join(":");
  };

  return (
    <div className="relative mb-24 h-dvh w-full lg:mb-0">
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAPID}
        fullscreenControl={false}
        reuseMaps
      >
        {!sheetCollapsed && (
          <DirectionHUD route={routes[activeRouteIndex]} from={from} to={to} />
        )}

        {originLocation && (
          <AdvancedMarker position={originLocation}>
            <Pin
              background="#028b1e"
              borderColor="#028b1e"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {destinationLocation && (
          <AdvancedMarker position={destinationLocation}>
            <Pin
              background="#bf2424"
              borderColor="#bf2424"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {vehiclePosition && (
          <AdvancedMarker position={vehiclePosition}>
            <Car className="text-Grey-300 fill-Grey-100 size-8" />
          </AdvancedMarker>
        )}
      </Map>

      {!hasArrived ? (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 rounded-t-2xl bg-white shadow-lg transition-transform",
            sheetCollapsed ? "translate-y-[85%]" : "translate-y-0",
          )}
        >
          <button
            onClick={() => setSheetCollapsed((p) => !p)}
            className="flex w-full justify-center py-3"
          >
            <div className="h-1 w-10 rounded-full bg-gray-300" />
          </button>

          {!sheetCollapsed && (
            <div className="p-4">
              <h3 className="mb-2 text-lg font-bold">Heading for pickup</h3>

              <div className="mb-4 flex items-center gap-2 text-sm">
                ETA:
                <span className="flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1 font-semibold">
                  <Clock4 className="size-4 text-yellow-500" />
                  {formatDuration(remainingDuration)}
                </span>
              </div>

              <div className="space-y-2">
                {routes.map((route, idx) => {
                  const leg = route.legs[0];
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectRoute(idx)}
                      className={cn(
                        "w-full rounded-lg border p-3 text-left",
                        idx === activeRouteIndex
                          ? "border-black bg-gray-100"
                          : "border-gray-200",
                      )}
                    >
                      <p className="text-sm font-semibold">
                        {leg.distance?.text} • {leg.duration?.text}
                      </p>
                      <p className="text-xs text-gray-500">
                        via {route.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-4 shadow-lg">
          <h3 className="mb-1 text-xl font-semibold">
            You have arrived at destination
          </h3>
          <p className="mb-4 text-sm text-gray-500">
            Tap below to start the trip.
          </p>
          <SubmitButton
            onClick={handleStartTrip}
            isSubmitting={isSubmitting}
            disabled={isSubmitting}
            className="bg-Grey-900! w-full"
          >
            Arrived at Destination
          </SubmitButton>
        </div>
      )}
    </div>
  );
}
