"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const airportTabs = [
  { tab: "ride", text: "Ride" },
  { tab: "hour", text: "Hours" },
  { tab: "delivery", text: "Delivery" },
];

export default function AirportTab({ currentTab }: { currentTab: string }) {
  const { push } = useRouter();

  return (
    <div className="flex-between bg-Grey-25 w-full rounded-full p-1">
      {airportTabs.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => push(`/airport-transfer?tab=${tab.tab}`)}
          className={cn(
            "rounded-full px-6 py-2 text-sm font-semibold sm:w-[30%] sm:text-base md:w-[40%]",
            tab.tab === currentTab
              ? "bg-Secondary-900 text-white"
              : "text-Grey-700 bg-transparent",
          )}
        >
          {tab.text}
        </button>
      ))}
    </div>
  );
}
