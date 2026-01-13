"use client";

import React, { useEffect, useState } from "react";
import { Car, Clock4, Loader2 } from "lucide-react";
import BaseButton from "@/components/ui/buttons/base-button";
import {
  Map,
  AdvancedMarker,
  Pin,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import DirectionHUD from "@/components/ui/widgets/map/direction-hud";
import { showToast } from "@/lib/toast";
import { completeTripRequestAction } from "@/lib/actions/ride-status.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { rideRequestTypeMap } from "@/mocks/constants";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type DirectionMapProps = {
  rideId: string;
  from: string;
  to: string;
  data: DriverOffer;
};

export default function DestinationDirectionMap({
  from,
  to,
  data,
}: DirectionMapProps) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const geometryLib = useMapsLibrary("geometry");
  const { push } = useRouter();

  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);
  const [isCompletingTrip, setIsCompletingTrip] = useState(false);

  const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [hasArrived, setHasArrived] = useState(false);
  const [sheetCollapsed, setSheetCollapsed] = useState(false);
  const [vehiclePosition, setVehiclePosition] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [remainingDuration, setRemainingDuration] = useState(0);

  // Keep origin/destination positions for custom markers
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
        suppressMarkers: true, // <- suppress default A/B markers
        polylineOptions: { strokeWeight: 5 },
      }),
    );
  }, [routesLib, geometryLib]);

  /* ---------------- Fetch routes ---------------- */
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
        if (leg) {
          setOriginLocation(leg.start_location);
          setDestinationLocation(leg.end_location);

          // Animate vehicle
          const route = res.routes[0];
          if (!route) return;

          const path = route.overview_path;
          const durationInSeconds = leg.duration?.value ?? 0;
          setRemainingDuration(durationInSeconds);

          let startTime: number;
          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / 1000; // in seconds
            const percentage = progress / durationInSeconds;

            if (percentage >= 1) {
              setVehiclePosition(path[path.length - 1].toJSON());
              setHasArrived(true);
              return;
            }

            const pathIndex = percentage * (path.length - 1);
            const pathIndexFloor = Math.floor(pathIndex);
            const pathIndexCeil = Math.ceil(pathIndex);
            const betweenPercent = pathIndex - pathIndexFloor;

            const newPosition = geometryLib.spherical.interpolate(
              path[pathIndexFloor],
              path[pathIndexCeil],
              betweenPercent,
            );

            setVehiclePosition(newPosition.toJSON());

            requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);

          // Update countdown
          const countdownInterval = setInterval(() => {
            setRemainingDuration((prev) => {
              if (prev <= 1) {
                clearInterval(countdownInterval);
                return 0;
              }
              return prev - 1;
            });
          }, 1000);

          // Fit camera to route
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
        }
      });
  }, [directionsService, directionsRenderer, map, from, to, geometryLib]);

  /* ---------------- Route switching ---------------- */
  const handleSelectRoute = (index: number) => {
    if (!directionsRenderer) return;
    setActiveRouteIndex(index);
    directionsRenderer.setRouteIndex(index);
  };

  /* ---------------- Arrival detection ---------------- */
  useEffect(() => {
    const leg = routes[activeRouteIndex]?.legs[0];
    if (!leg?.distance?.value) return;
  }, [routes, activeRouteIndex]);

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

  const handleCompleteTrip = async () => {
    if (!data.offer_id) {
      showToast("Trip ID is missing.", "error");
      return;
    }
    try {
      setIsCompletingTrip(true);
      const rsp = await completeTripRequestAction(String(data.request_id), {
        request_type: rideRequestTypeMap[data.offer_type],
      });
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, push, "/carrier/rides?tab=completed-rides");
      }
    } catch {
      showToast("Something went wrong", "error");
    } finally {
      setIsCompletingTrip(false);
    }
  };

  return (
    <div className="relative h-dvh w-full">
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAPID}
        fullscreenControl={false}
        reuseMaps
      >
        {/* Custom A marker */}
        {originLocation && (
          <AdvancedMarker position={originLocation} title="Pick-up point">
            <Pin
              background="#028b1e"
              borderColor="#028b1e"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {/* Custom B marker */}
        {destinationLocation && (
          <AdvancedMarker position={destinationLocation} title="Drop-off point">
            <Pin
              background="#bf2424"
              borderColor="#bf2424"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {/* Vehicle Marker */}
        {vehiclePosition && (
          <AdvancedMarker position={vehiclePosition}>
            <Car className="size-8 text-Grey-300 fill-Grey-100" />
          </AdvancedMarker>
        )}

        {!sheetCollapsed && (
          <DirectionHUD route={routes[activeRouteIndex]} from={from} to={to} />
        )}
      </Map>

      {/* ---------------- Bottom Sheet ---------------- */}
      {!hasArrived ? (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 rounded-t-2xl bg-white shadow-lg transition-transform duration-300",
            sheetCollapsed ? "translate-y-[85%]" : "translate-y-0",
          )}
        >
          {/* Handle */}
          <button
            onClick={() => setSheetCollapsed((p) => !p)}
            className="mb-2 flex w-full justify-center pt-3"
          >
            <div className="h-1 w-10 rounded-full bg-gray-300" />
          </button>

          {!sheetCollapsed && (
            <div className="p-4">
              <h3 className="mb-2 text-lg font-bold">Heading to destination</h3>

              {/* ETA */}
              <div className="mb-4 flex items-center text-sm">
                ETA:
                <span className="ml-2 flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1 font-semibold">
                  <Clock4 className="size-4 text-yellow-500" />
                  {formatDuration(remainingDuration)}
                </span>
              </div>

              {/* Routes */}
              <div className="space-y-2">
                {routes.map((route, idx) => {
                  const leg = route.legs[0];
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectRoute(idx)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg border p-3 text-left transition",
                        idx === activeRouteIndex
                          ? "border-black bg-gray-100"
                          : "border-gray-200",
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          {leg.distance?.text} • {leg.duration?.text}
                        </p>
                        <p className="text-xs text-gray-500">
                          via {route.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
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
              onClick={handleCompleteTrip}
              className="bg-Grey-900! hover:bg-Grey-900/70! flex-center block"
            >
              {isCompletingTrip ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                "Arrived at destination"
              )}
            </BaseButton>
          </div>
        </div>
      )}
    </div>
  );
}
