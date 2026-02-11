"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { AboutUsSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function AboutUsHero() {
  const { t } = useTranslation();
  const td = getI18nData<AboutUsSchema>(t, "about", "ab_01.s");

  return (
    <section className="bg-Secondary-900 text-white">
      <div className="container py-12 md:py-14">
        <div className="grid grid-cols-1 items-start justify-start gap-6 md:grid-cols-2 md:justify-between md:gap-12">
          <div className="col-start gap-6">
            <h1 className="text-4xl font-semibold capitalize md:text-5xl lg:text-6xl xl:text-7xl">
              {td?.h1}
            </h1>
            <p className="text-lg font-normal md:text-xl">
              {td?.p_0}
              <br />
              <br />
              {td?.p_1}
            </p>
          </div>
          <div className="w-full">
            <Image
              src="/images/about.png"
              alt="about image"
              width={600}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
