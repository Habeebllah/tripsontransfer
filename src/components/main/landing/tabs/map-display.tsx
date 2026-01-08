"use client";

import { cn } from "@/lib/utils";
import { INITIAL_CAMERA } from "@/mocks/constants";
import {
  Map,
  useMapsLibrary,
  useMap,
  MapCameraProps,
  MapCameraChangedEvent,
  AdvancedMarker,
  Pin,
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
  onLocationsChanged,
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
}) => {
  const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
  console.log("🚀 ~ DirectionsRendererComponent ~ routes:", routes)
  const { setDistance, setDuration } = useBooking();

  useEffect(() => {
    if (!directionsService || !directionsRenderer || !map) return;

    if (from && to && from.trim() && to.trim()) {
      directionsService
        .route({
          origin: from,
          destination: to,
          travelMode: google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true,
        })
        .then((response) => {
          const leg = response.routes[0]?.legs[0];
          if (!leg) return;

          setRoutes(response.routes);
          directionsRenderer.setMap(map);
          directionsRenderer.setDirections(response);

          onLocationsChanged(leg.start_location, leg.end_location);
          setDistance(leg.distance?.text || "");
          setDuration(leg.duration?.text ?? "");
        })
        .catch(() => {
          directionsRenderer.setDirections(null);
          setRoutes([]);
          onLocationsChanged(null, null);
          setDistance("");
          setDuration("");
        });
    } else {
      directionsRenderer.setDirections(null);
      setRoutes([]);
      onLocationsChanged(null, null);
      setDistance("");
      setDuration("");
    }
  }, [
    directionsService,
    directionsRenderer,
    map,
    from,
    to,
    onLocationsChanged,
    setDistance,
    setDuration,
  ]);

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
  const [originLocation, setOriginLocation] =
    useState<google.maps.LatLng | null>(null);
  const [destinationLocation, setDestinationLocation] =
    useState<google.maps.LatLng | null>(null);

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

  // Initialize DirectionsService and DirectionsRenderer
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
          onLocationsChanged={handleLocationsChanged}
        />

        {/* Origin marker */}
        {originLocation && (
          <AdvancedMarker position={originLocation} title="Pick-up point">
            <Pin
              background="#028b1e"
              borderColor="#028b1e"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {/* Destination marker */}
        {destinationLocation && (
          <AdvancedMarker position={destinationLocation} title="Drop-off point">
            <Pin
              background="#bf2424"
              borderColor="#bf2424"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}
      </Map>
    </div>
  );
}
