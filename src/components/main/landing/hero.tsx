"use client";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import RideTab from "./tabs/ride-tab";

const heroTabs = [
  { tab: "ride", text: "Ride" },
  { tab: "hour", text: "Hours" },
  { tab: "delivery", text: "Delivery" },
];

export default function Hero() {
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "ride";

  return (
    <section className="bg-Primary-25 py-16 bg-[url('/images/hero.png')] bg-center bg-no-repeat bg-cover">
      <div className="container py-16 md:py-24">
        <div className="flex size-full items-center">
          <div className="col-start w-full max-w-[480px] gap-5 rounded-2xl border bg-[#DDDDDD3D] pt-5 md:p-5 shadow-[2px_4px_8px_0px_#00000014] backdrop-blur-[6px]">
            <div className="flex-between bg-Grey-25 w-full rounded-full p-1">
              {heroTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => push(`?tab=${tab.tab}`)}
                  className={cn(
                    "rounded-full px-6 py-2 text-sm sm:w-[30%] sm:text-base",
                    tab.tab === currentTab
                      ? "bg-Secondary-900 text-white"
                      : "text-Grey-700 bg-transparent",
                  )}
                >
                  {tab.text}
                </button>
              ))}
            </div>

            <div className="w-full">
              <RideTab />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
