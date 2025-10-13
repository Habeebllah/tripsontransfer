"use client";

import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import RideTab from "./tabs/ride-tab";
import HourTab from "./tabs/hour-tab";
import DeliveryTab from "./tabs/delivery-tab";

const heroTabs = [
  { tab: "ride", text: "Ride/Km" },
  { tab: "hour", text: "Ride/Hr" },
  { tab: "delivery", text: "Delivery/Kg" },
];

export default function Hero() {
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "ride";

  const renderTabContent = () => {
    switch (currentTab) {
      case "ride":
        return <RideTab />;
      case "hour":
        return <HourTab />;
      case "delivery":
        return <DeliveryTab />;
      default:
        return (
          <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
            No Tab Selected
          </div>
        );
    }
  };

  return (
    <section className="bg-Primary-25 bg-[url('/images/hero.png')] bg-cover bg-no-repeat">
      <div className="container py-16 md:py-20">
        <div className="grid size-full grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="col-start size-full gap-5 overflow-hidden rounded-2xl border bg-[#DDDDDD3D] px-2 py-5 shadow-[2px_4px_8px_0px_#00000014] backdrop-blur-[6px] md:p-5">
            <div className="flex-between bg-Grey-25 w-full rounded-full p-1">
              {heroTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => push(`?tab=${tab.tab}`)}
                  className={cn(
                    "rounded-full px-6 py-2 text-xs sm:w-[30%] sm:text-sm md:text-base",
                    tab.tab === currentTab
                      ? "bg-Secondary-900 text-white"
                      : "text-Grey-700 bg-transparent",
                  )}
                >
                  {tab.text}
                </button>
              ))}
            </div>
            <div className="w-full">{renderTabContent()}</div>
          </div>
          {/* {currentTab === "ride" && <MapDisplay />} */}
        </div>
      </div>
    </section>
  );
}

// function MapDisplay() {
//   const { from, to } = useBooking();

//   return (
//     <div className="relative hidden h-[500px] w-full max-w-[600px] rounded-2xl border bg-gray-200 md:block">
//       <div className="flex-center absolute inset-0 flex-col gap-2 p-4 text-center text-gray-600">
//         <p className="text-lg font-semibold">Google Map Placeholder</p>
//         {from && <p>From: {from}</p>}
//         {to && <p>To: {to}</p>}
//         {!from && !to && (
//           <p>
//             Enter &apos;From&apos; and &apos;To&apos; locations to see them
//             here.
//           </p>
//         )}
//         <p className="text-sm text-gray-500">
//           (Full Google Maps integration requires an API key and a dedicated map
//           library.)
//         </p>
//       </div>
//       {/* Here you would integrate an actual Google Maps component */}
//       {/* Example: <GoogleMapComponent from={from} to={to} /> */}
//     </div>
//   );
// }
