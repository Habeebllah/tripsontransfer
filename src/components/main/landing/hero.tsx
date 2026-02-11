"use client";

import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import RideTab from "./tabs/ride-tab";
import HourTab from "./tabs/hour-tab";
import DeliveryTab from "./tabs/delivery-tab";
import { useBooking } from "@/context/booking-context";
import { MapDisplay } from "./tabs/map-display";
import { useTranslation } from "react-i18next";
import { getHeroTabs } from "@/mocks/constants";
import { CostructionInfoSchema, HeroSchema } from "@/types/translation";
import { getI18nData } from "@/helpers/i18n-helper";

export default function Hero() {
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "ride";
  const { from, to } = useBooking();
  const { t } = useTranslation();
  const tabLinks = getHeroTabs(t);
  const data = getI18nData<HeroSchema>(t, "landing_page", "hero.s");
  const otd = getI18nData<CostructionInfoSchema>(t, "others", "c_01n.s");

  const isValid =
    currentTab === "hour" ? from.length > 0 : from.length > 0 && to.length > 0;

  const renderTabContent = () => {
    switch (currentTab) {
      case "ride":
        return <RideTab td={data!} otd={otd!} />;
      case "hour":
        return <HourTab td={data!} otd={otd!} />;
      case "delivery":
        return <DeliveryTab td={data!} otd={otd!} />;
      default:
        return (
          <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
            {data!.h04 ?? "Please select a valid tab to see the content."}
          </div>
        );
    }
  };

  return (
    <section className="bg-Primary-25 bg-[url('/images/hero.png')] bg-cover bg-no-repeat">
      <div className="lg:mx-auto lg:w-[90%]! lg:py-20">
        <div className="grid size-full grid-cols-1 lg:grid-cols-2 lg:gap-8">
          <div className="col-start order-2 size-full gap-5 overflow-hidden rounded-2xl border bg-[#DDDDDD3D] px-2 py-5 shadow-[2px_4px_8px_0px_#00000014] backdrop-blur-[6px] md:p-5 lg:order-1">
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
            <div className="w-full">{renderTabContent()}</div>
          </div>
          {isValid && <MapDisplay from={from} to={to} />}
        </div>
      </div>
    </section>
  );
}
