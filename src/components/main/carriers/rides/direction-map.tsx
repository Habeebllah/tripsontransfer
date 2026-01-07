"use client";

import { useEffect, useState } from "react";
import { Clock4 } from "lucide-react";
import { Map, AdvancedMarker, Pin, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { cn } from "@/lib/utils";
import DirectionHUD from "@/components/ui/widgets/map/direction-hud";
import BaseButton from "@/components/ui/buttons/base-button";

type DirectionMapProps = {
  rideId: string;
  from: string;
  to: string;
};

const ARRIVAL_THRESHOLD_METERS = 30;

export default function DirectionMap({ from, to }: DirectionMapProps) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");

  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);

  const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [hasArrived, setHasArrived] = useState(false);
  const [sheetCollapsed, setSheetCollapsed] = useState(false);

  // Keep origin/destination positions
  const [originLocation, setOriginLocation] = useState<google.maps.LatLng | null>(null);
  const [destinationLocation, setDestinationLocation] = useState<google.maps.LatLng | null>(null);

  /* ---------------- Init directions ---------------- */
  useEffect(() => {
    if (!routesLib) return;

    setDirectionsService(new routesLib.DirectionsService());
    setDirectionsRenderer(
      new routesLib.DirectionsRenderer({
        suppressMarkers: true, // <- suppress default markers
        polylineOptions: { strokeWeight: 5 },
      }),
    );
  }, [routesLib]);

  /* ---------------- Fetch routes ---------------- */
  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map) return;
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
  }, [directionsService, directionsRenderer, map, from, to]);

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

    if (leg.distance.value <= ARRIVAL_THRESHOLD_METERS) {
      setHasArrived(true);
    }
  }, [routes, activeRouteIndex]);

  return (
    <div className="relative h-dvh w-full">
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAPID}
        fullscreenControl={false}
        reuseMaps
      >
        {/* Top navigation HUD */}
        {!sheetCollapsed && (
          <DirectionHUD route={routes[activeRouteIndex]} from={from} to={to} />
        )}

        {/* Custom A marker */}
        {originLocation && (
          <AdvancedMarker position={originLocation} title="Pick-up point">
            <Pin background="#028b1e" borderColor="#028b1e" glyphColor="#ffffff" />
          </AdvancedMarker>
        )}

        {/* Custom B marker */}
        {destinationLocation && (
          <AdvancedMarker position={destinationLocation} title="Drop-off point">
            <Pin background="#bf2424" borderColor="#bf2424" glyphColor="#ffffff" />
          </AdvancedMarker>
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
              <h3 className="mb-2 text-lg font-bold">Heading for Picking Up</h3>

              {/* ETA */}
              <div className="mb-4 flex items-center text-sm">
                ETA:
                <span className="ml-2 flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1 font-semibold">
                  <Clock4 className="size-4 text-yellow-500" />
                  {routes[activeRouteIndex]?.legs[0].duration?.text}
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
                        <p className="text-xs text-gray-500">via {route.summary}</p>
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
            You have arrived at pickup
          </h3>
          <p className="text-grey-500 mb-4 text-sm font-normal">
            Great, tap &quot;Arrived at pickup&quot; to begin this trip.
          </p>
          <div className="w-full">
            <BaseButton className="bg-Grey-900! hover:bg-Grey-900/70! block">
              Arrived at pickup
            </BaseButton>
          </div>
        </div>
      )}
    </div>
  );
}
