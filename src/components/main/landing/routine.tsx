"use client";

import Image from "next/image";
import RouteImage from "/public/images/route.png";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

const routeData = (t: TFunction) => [
  {
    id: 1,
    icon: "/svgs/route.svg",
    title: t("route_title_1"),
    content: t("route_desc_1"),
  },
  {
    id: 2,
    icon: "/svgs/car.svg",
    title: t("route_title_2"),
    content: t("route_desc_2"),
  },
  {
    id: 3,
    icon: "/svgs/driver.svg",
    title: t("route_title_3"),
    content: t("route_desc_3"),
  },
];

export default function Routine() {
  const { t } = useTranslation();
  const routineLinks = routeData(t);
  const [openInfo, setOpenInfo] = useState<number>(1);

  const toggleInfo = (id: number) => {
    setOpenInfo(id);
  };

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="grid w-full gap-8 lg:grid-cols-[688px_1fr]">
          <div className="col-start w-full gap-6">
            {routineLinks.map((info, idx) => (
              <div
                key={idx}
                className="relative flex w-full items-start justify-between gap-5 md:w-[90%]"
              >
                <button
                  onClick={() => toggleInfo(info.id)}
                  className={cn(
                    "col-start w-full max-w-[90%] gap-6 rounded-xl border bg-white p-4 text-start md:p-6",
                    info.id === openInfo ? "border-Aqua-100" : "border-Grey-50",
                  )}
                >
                  {info.id === openInfo && (
                    <Image
                      src={info.icon}
                      alt="route icon"
                      width={80}
                      height={80}
                      className="size-14!"
                    />
                  )}
                  <div className="col-start">
                    <h3 className="text-Grey-900 text-lg font-semibold sm:text-xl md:text-2xl">
                      {info.title}
                    </h3>
                    {info.id === openInfo && (
                      <p className="text-Grey-700 text-sm font-normal sm:text-base">
                        {info.content}
                      </p>
                    )}
                  </div>
                </button>
                <div
                  className={cn(
                    "absolute right-0 h-full w-1.5 rounded-lg",
                    info.id === openInfo ? "bg-Aqua-100" : "bg-Grey-100",
                  )}
                />
              </div>
            ))}
          </div>
          <div className="flex w-full items-end justify-end">
            <Image src={RouteImage} alt="route image" className="rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
