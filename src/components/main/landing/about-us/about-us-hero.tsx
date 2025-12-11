"use client";
import Image from "next/image";
import AboutImage from "/public/images/about.png";
import { useTranslation } from "react-i18next";

export default function AboutUsHero() {
  const { t } = useTranslation();

  return (
    <section className="bg-Secondary-900 text-white">
      <div className="container py-12 md:py-14">
        <div className="grid grid-cols-1 items-start justify-start gap-6 md:grid-cols-2 md:justify-between md:gap-12">
          <div className="col-start gap-6">
            <h1 className="text-4xl font-semibold capitalize md:text-5xl lg:text-6xl xl:text-7xl">
              {t("link_about_us")}
            </h1>
            <p className="text-lg font-normal md:text-xl">
              {t("about_us_desc")}
              <br />
              <br />
              {t("about_us_desc_2")}
            </p>
          </div>
          <div className="w-full">
            <Image src={AboutImage} alt="about image" />
          </div>
        </div>
      </div>
    </section>
  );
}
