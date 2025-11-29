import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps"
import { ArrowUpFromDot } from "lucide-react";
import { useEffect, useState } from "react";


export default function Direction() {
    const map = useMap();
    const routesLibrary = useMapsLibrary('routes');
    const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService | null>(null);
    const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer | null>(null);
    const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);
    console.log("🚀 ~ Direction ~ routes:", routes)
    const [selectedRoute, setSelectedRoute] = useState<google.maps.DirectionsRoute | null>(null);

    useEffect(() => {
        if (!map || !routesLibrary) return;
        setDirectionsService(new routesLibrary.DirectionsService());
        setDirectionsRenderer(new routesLibrary.DirectionsRenderer({ map }));
    }, [map, routesLibrary]);

    useEffect(() => {
        if (!directionsService || !directionsRenderer) return;

        directionsService.route({
            origin: "100 Front St, Toronto ON",
            destination: "500 College St, Toronto ON",
            travelMode: google.maps.TravelMode.DRIVING,
            provideRouteAlternatives: true,
        })
            .then((response) => {
                setRoutes(response.routes);
                directionsRenderer.setDirections(response);
                setSelectedRoute(response.routes[0]);
            })
            .catch((error) => console.error("Directions request failed", error));
    }, [directionsService, directionsRenderer]);

    return (
        <>
            {selectedRoute &&
                <div className="mb-4 rounded-2xl bg-[#1A004B] p-4 text-white absolute top-0 w-full">
                    <div className="mb-2 flex items-start gap-3">
                        <div className="col-center gap-2">
                            <ArrowUpFromDot />
                            <span className="text-sm font-bold">150 ft.</span>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold">{selectedRoute.summary}</h4>
                            <p className="text-sm text-gray-400">toward {selectedRoute.legs[0].start_address}</p>
                            <div className="mt-5 flex items-center text-sm">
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
                                <div className="col-start">
                                    <span>Pickup at {selectedRoute.summary}</span>
                                    <span className="text-Grey-100 text-xs">
                                        {selectedRoute.legs[0].duration?.text} ({selectedRoute.legs[0].distance?.text}) away
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>)
}
