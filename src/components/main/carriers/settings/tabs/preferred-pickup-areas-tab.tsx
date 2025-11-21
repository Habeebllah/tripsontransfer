"use client";

import { MapContainer, TileLayer, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon, LatLngExpression } from "leaflet";

// Fix for default Leaflet icons
const defaultIcon = new Icon({
  iconUrl: "/images/marker-icon.png",
  shadowUrl: "/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Set default icon for Leaflet
if (typeof window !== "undefined") {
  Object.defineProperty(Icon.Default, "imagePath", {
    get: function () {
      return undefined;
    },
  });
  Icon.Default.mergeOptions({
    iconRetinaUrl: defaultIcon.options.iconUrl,
    iconUrl: defaultIcon.options.iconUrl,
    shadowUrl: defaultIcon.options.shadowUrl,
  });
}

export default function PreferredPickupAreasTab() {
  const center: LatLngExpression = [6.5244, 3.3792];
  const polygon: LatLngExpression[] = [
    [6.6, 3.3],
    [6.4, 3.2],
    [6.3, 3.5],
    [6.4, 3.7],
    [6.6, 3.8],
  ];

  return (
    <div className="col-center gap-5 rounded-lg bg-white p-4 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">
        Preferred Pickup Areas
      </h2>

      <div className="relative h-[400px] w-full max-w-2xl overflow-hidden rounded-lg">
        <MapContainer
          center={center}
          zoom={8}
          scrollWheelZoom={false}
          className="z-0 h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Polygon
            positions={polygon}
            pathOptions={{ color: "red", fillColor: "#f03", fillOpacity: 0.5 }}
          />
        </MapContainer>

        <div className="absolute top-4 right-4 z-10 flex space-x-2 rounded-full bg-white p-2 shadow-md">
          <button className="bg-Aqua-300 hover:bg-Aqua-300 focus:ring-opacity-50 rounded-full p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <svg
              width="20"
              height="20"
              viewBox="0 0 29 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.3161 21.7855L14.086 24.8533M14.086 24.8533L11.0182 21.6232M14.086 24.8533L14.6269 3.86028M21.7851 11.3971L24.8529 14.6272M24.8529 14.6272L21.6229 17.6951M24.8529 14.6272L3.8599 14.0864M7.08999 11.0185L3.8599 14.0864M3.8599 14.0864L6.92773 17.3164M11.3968 6.9281L14.6269 3.86028M14.6269 3.86028L17.6947 7.09036"
                stroke="white"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className="focus:ring-opacity-50 rounded-full bg-gray-700 p-2 text-white hover:bg-gray-800 focus:ring-2 focus:ring-gray-700 focus:outline-none">
            <svg
              width="20"
              height="20"
              viewBox="0 0 29 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M21.0772 12.4561L10.3233 22.6708C9.65267 23.3077 8.80562 23.7286 7.89293 23.8781L5.28143 24.3061C4.46916 24.4392 3.77837 23.7115 3.95276 22.9072L4.51469 20.3202C4.711 19.4167 5.1742 18.593 5.84458 17.9562L16.5985 7.74152L21.0772 12.4561ZM19.5496 4.93965C20.8516 3.7033 22.9092 3.75629 24.1457 5.05806C25.3824 6.36009 25.3293 8.41855 24.0273 9.65517L22.346 11.2511L17.8683 6.53554L19.5496 4.93965Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <button className="focus:ring-opacity-50 rounded-full bg-gray-700 p-2 text-white hover:bg-gray-800 focus:ring-2 focus:ring-gray-700 focus:outline-none">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_11211_76455)">
                <path
                  d="M15.1774 1.55218C20.2236 1.8727 24.4454 5.09424 26.249 9.53041C26.4914 10.127 26.2044 10.8076 25.6081 11.0505C25.0112 11.2932 24.3307 11.0055 24.088 10.4086C22.5628 6.65758 18.9285 3.97412 14.6265 3.86297C8.82954 3.71362 4.00907 8.29213 3.85956 14.0891C3.71038 19.886 8.28869 24.7067 14.0856 24.856C14.7292 24.873 15.2375 25.4081 15.2212 26.0517C15.2047 26.6955 14.6693 27.2044 14.0256 27.1882C6.94036 27.0057 1.34398 21.1141 1.52635 14.0289C1.70905 6.94378 7.60142 1.34722 14.6866 1.52976L15.1774 1.55218ZM26.0483 13.4934C26.6921 13.5102 27.2013 14.0462 27.1848 14.69C27.0491 19.9521 23.7642 24.3904 19.1852 26.2525C18.5884 26.4951 17.9079 26.2081 17.665 25.6115C17.4224 25.0147 17.7092 24.3341 18.306 24.0914C22.057 22.5661 24.7416 18.932 24.8526 14.6299C24.8693 13.9861 25.4044 13.4769 26.0483 13.4934ZM14.4453 10.8577C16.3776 10.9075 17.9036 12.5145 17.854 14.4467C17.8042 16.379 16.1974 17.9052 14.265 17.8554C12.3327 17.8055 10.8066 16.1987 10.8563 14.2664C10.9063 12.3342 12.5131 10.808 14.4453 10.8577Z"
                  fill="currentColor"
                />
              </g>
              <defs>
                <clipPath id="clip0_11211_76455">
                  <rect
                    width="28"
                    height="28"
                    fill="currentColor"
                    transform="translate(0.721153) rotate(1.47584)"
                  />
                </clipPath>
              </defs>
            </svg>
          </button>

          <button className="focus:ring-opacity-50 rounded-full bg-red-500 p-2 text-white hover:bg-red-600 focus:ring-2 focus:ring-red-500 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.927a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.14-2.007-2.204L3.75 4.5h16.5v.75M12 2.25h.007v.007H12V2.25zm-2.25.75L6.75 4.5M4.5 6.75h15"
              />
            </svg>
          </button>
        </div>
      </div>

      <button className="focus:ring-opacity-50 mt-8 w-full max-w-2xl rounded-md bg-black px-6 py-3 text-lg font-medium text-white hover:bg-gray-800 focus:ring-2 focus:ring-black focus:outline-none">
        Save
      </button>
    </div>
  );
}
