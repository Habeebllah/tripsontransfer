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
  console.log("🚀 ~ DirectionsRendererComponent ~ routes:", routes);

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
          const leg = response.routes[0]?.legs[0];
          if (leg) {
            onLocationsChanged(leg.start_location, leg.end_location);
          } else {
            onLocationsChanged(null, null);
          }
        })
        .catch(() => {
          // console.error("Directions request failed:", error);
          directionsRenderer.setDirections(null);
          setRoutes([]);
          onLocationsChanged(null, null);
        });
    } else {
      directionsRenderer.setDirections(null);
      setRoutes([]);
      onLocationsChanged(null, null);
    }
  }, [
    directionsService,
    directionsRenderer,
    map,
    from,
    to,
    onLocationsChanged,
  ]);

  return null;
};

export function RequestMapDisplay({ className, from, to }: MapDisplayProps) {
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
        "relative h-[200px] w-full max-w-full border bg-gray-200 lg:rounded-2xl",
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
          onLocationsChanged={handleLocationsChanged}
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
