"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { RouteSectionSchema } from "@/types/translation";
import { getI18nData } from "@/helpers/i18n-helper";

const routeData = (t: RouteSectionSchema) => [
  {
    id: 1,
    icon: "/svgs/route.svg",
    title: t.t_01,
    content: t.td_01,
  },
  {
    id: 2,
    icon: "/svgs/car.svg",
    title: t.t_02,
    content: t.td_02,
  },
  {
    id: 3,
    icon: "/svgs/driver.svg",
    title: t.t_03,
    content: t.td_03,
  },
];

export default function Routine() {
  const { t } = useTranslation();
  const data = getI18nData<RouteSectionSchema>(t, "landing_page", "r_04.s");
  const routineLinks = routeData(data!);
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
            <Image
              src="/images/route.png"
              alt="route image"
              className="rounded-lg"
              width={600}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
