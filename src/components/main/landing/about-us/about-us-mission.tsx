"use client";

import { getI18nData } from "@/helpers/i18n-helper";
import { AboutUsSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function AboutUsMission() {
  const { t } = useTranslation();
  const td = getI18nData<AboutUsSchema>(t, "about", "ab_01.s");

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-2">
          <div className="col-start w-full gap-5">
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/about/mission.svg"}
                alt="mission icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-62.5 sm:text-xl md:text-2xl">
                  {td?.mi_t}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {td?.mi_d}
                </p>
              </div>
            </div>
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/about/vision.svg"}
                alt="vision icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-62.5 sm:text-xl md:text-2xl">
                  {td?.vi_t}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {td?.vi_d}
                </p>
              </div>
            </div>
          </div>
          <div className="col-start w-full gap-5">
            <Image
              src="/images/about-mission.png"
              alt="mission image"
              width={600}
              height={400}
            />
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/airport-1.svg"}
                alt="icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-62.5 sm:text-xl md:text-2xl">
                  {td?.t_0w}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {td?.t_0d}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
