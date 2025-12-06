"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type RideTabsProps = {
  currentTab: "scheduled-rides" | "completed-rides";
};

const ridesTab = [
  {
    path: "scheduled-rides",
    text: "Scheduled rides",
  },
  {
    path: "completed-rides",
    text: "Completed rides",
  },
];

export default function RideTabs({ currentTab }: RideTabsProps) {
  const { push } = useRouter();

  return (
    <nav className="flex-start border-Grey-100 w-full border-b">
      {ridesTab.map((ride, idx) => (
        <button
          key={idx}
          onClick={() => push(`/carrier/rides?tab=${ride.path}`)}
          className={cn(
            "px-6 py-2 text-sm font-semibold sm:px-10 sm:text-base",
            ride.path === currentTab
              ? "border-Aqua-300 text-Aqua-300 border-b"
              : "text-Grey-500",
          )}
        >
          {ride.text}
        </button>
      ))}
    </nav>
  );
}
