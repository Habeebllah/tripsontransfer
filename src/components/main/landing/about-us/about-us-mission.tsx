"use client";
import Image from "next/image";
import MissionImage from "/public/images/about-mission.png";
import { useTranslation } from "react-i18next";

export default function AboutUsMission() {
  const { t } = useTranslation();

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
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  {t("mission_title")}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {t("mission_desc")}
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
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  {t("vision_title")}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {t("vision_desc")}
                </p>
              </div>
            </div>
          </div>
          <div className="col-start w-full gap-5">
            <Image src={MissionImage} alt="mission image" />
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/airport-1.svg"}
                alt="icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  {t("why_we_exist_title")}
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  {t("why_we_exist_desc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
