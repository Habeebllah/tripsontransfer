"use client";

import { cn } from "@/lib/utils";
import { INITIAL_CAMERA } from "@/mocks/constants";
import {
  AdvancedMarker,
  Map,
  MapCameraChangedEvent,
  MapCameraProps,
  Pin,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { useCallback, useEffect, useState } from "react";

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
  onLocationsChanged,
  onLoadingChange, // ✅ NEW
  onError, // ✅ NEW
}: {
  directionsService: google.maps.DirectionsService | null;
  directionsRenderer: google.maps.DirectionsRenderer | null;
  map: google.maps.Map | null;
  from?: string;
  to?: string;
  onLocationsChanged: (
    start: google.maps.LatLng | null,
    end: google.maps.LatLng | null,
  ) => void;
  onLoadingChange: (loading: boolean) => void; // ✅ NEW
  onError: (error: boolean) => void; // ✅ NEW
}) => {
  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map) return;

    if (from && to && from.trim() !== "" && to.trim() !== "") {
      onLoadingChange(true); // ✅ NEW
      onError(false); // ✅ NEW

      directionsService
        .route({
          origin: from,
          destination: to,
          travelMode: google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true,
        })
        .then((response) => {
          directionsRenderer.setMap(map);
          directionsRenderer.setDirections(response);

          const leg = response.routes[0]?.legs[0];
          if (leg) {
            onLocationsChanged(leg.start_location, leg.end_location);
          } else {
            onLocationsChanged(null, null);
          }
        })
        .catch(() => {
          directionsRenderer.setDirections(null);
          onLocationsChanged(null, null);
          onError(true); // ✅ NEW
        })
        .finally(() => {
          onLoadingChange(false); // ✅ NEW
        });
    } else {
      directionsRenderer.setDirections(null);
      onLocationsChanged(null, null);
      onLoadingChange(false); // ✅ NEW
    }
  }, [
    directionsService,
    directionsRenderer,
    map,
    from,
    to,
    onLocationsChanged,
    onLoadingChange,
    onError,
  ]);

  return null;
};

export function RequestMapDisplay({ className, from, to }: MapDisplayProps) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");

  // ✅ NEW: stable map instance for production refresh
  const [mapReady, setMapReady] = useState<google.maps.Map | null>(null);

  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);

  const [cameraProps, setCameraProps] =
    useState<MapCameraProps>(INITIAL_CAMERA);

  const [originLocation, setOriginLocation] =
    useState<google.maps.LatLng | null>(null);
  const [destinationLocation, setDestinationLocation] =
    useState<google.maps.LatLng | null>(null);

  // ✅ NEW: loading + error state for directions
  const [loadingDirections, setLoadingDirections] = useState(true);
  const [directionsError, setDirectionsError] = useState(false);

  const handleLocationsChanged = useCallback(
    (start: google.maps.LatLng | null, end: google.maps.LatLng | null) => {
      setOriginLocation(start);
      setDestinationLocation(end);
    },
    [],
  );

  const handleCameraChange = useCallback(
    (ev: MapCameraChangedEvent) => setCameraProps(ev.detail),
    [],
  );

  // ✅ NEW: ensure map is ready after production refresh
  useEffect(() => {
    if (map && !mapReady) {
      setMapReady(map);
    }
  }, [map, mapReady]);

  // Initialize DirectionsService and DirectionsRenderer (UNCHANGED)
  useEffect(() => {
    if (!routesLib) return;
    setDirectionsService(new routesLib.DirectionsService());
    setDirectionsRenderer(
      new routesLib.DirectionsRenderer({ suppressMarkers: true }),
    );
  }, [routesLib]);

  return (
    <div
      className={cn(
        "relative h-[200px] w-full max-w-full border bg-gray-200 lg:rounded-2xl",
        className,
      )}
    >
      {/* ✅ NEW: Skeleton loader */}
      {loadingDirections && (
        <div className="absolute inset-0 z-10 animate-pulse bg-gray-300" />
      )}

      {/* ✅ NEW: Error UI */}
      {directionsError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100 text-sm text-gray-600">
          Unable to load route
        </div>
      )}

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
          map={mapReady} // ✅ UPDATED: use stable map
          from={from}
          to={to}
          onLocationsChanged={handleLocationsChanged}
          onLoadingChange={setLoadingDirections} // ✅ NEW
          onError={setDirectionsError} // ✅ NEW
        />

        {originLocation && (
          <AdvancedMarker position={originLocation} title={"Pick-up point"}>
            <Pin
              background={"#028b1e"}
              borderColor={"#028b1e"}
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {destinationLocation && (
          <AdvancedMarker
            position={destinationLocation}
            title={"Drop-off point"}
          >
            <Pin
              background={"#bf2424"}
              borderColor={"#bf2424"}
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}
      </Map>
    </div>
  );
}
