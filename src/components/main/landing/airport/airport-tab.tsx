"use client";

import { cn } from "@/lib/utils";
import { TRAVEL_SERVICE_TABS } from "@/mocks/constants";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function AirportTab({ currentTab }: { currentTab: string }) {
  const { push } = useRouter();
  const { t } = useTranslation();
  const tabLinks = TRAVEL_SERVICE_TABS(t);

  return (
    <div className="flex-between bg-Grey-25 w-full rounded-full p-1">
      {tabLinks.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => push(`?tab=${tab.tab}`)}
          className={cn(
            "rounded-full px-4 py-2 text-xs sm:w-[30%] sm:text-sm md:px-6 md:text-base",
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
