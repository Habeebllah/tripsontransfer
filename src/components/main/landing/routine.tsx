"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const ROUTE_STEPS = [
  {
    id: 1,
    icon: "/svgs/route.svg",
    title: "Enter your route and select car",
    content:
      "Enter all the required data in the search field and then choose the desired vehicle.",
  },
  {
    id: 2,
    icon: "/svgs/car.svg",
    title: "Complete booking form",
    content:
      "Enter the details of the lead passenger, add extras if you wish. Proceed to payment and receive your voucher.",
  },
  {
    id: 3,
    icon: "/svgs/driver.svg",
    title: "Meet your driver",
    content:
      "You will receive your driver's details 6 hours prior to pickup and he will be waiting for you on-site with a Name Sign.",
  },
];

export default function Routine() {
  const [openInfo, setOpenInfo] = useState<number>(1);

  const toggleInfo = (id: number) => {
    setOpenInfo(id);
  };

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="grid w-full gap-8 lg:grid-cols-[688px_1fr]">
          <div className="col-start w-full gap-6">
            {ROUTE_STEPS.map((info, idx) => (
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
