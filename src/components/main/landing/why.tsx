"use client";
import Image from "next/image";
import WhyImage from "/public/images/why.png";
import Why1 from "/public/svgs/why1.svg";
import Why2 from "/public/svgs/why2.svg";
import Why3 from "/public/svgs/why3.svg";
import Why4 from "/public/svgs/why4.svg";
import { useTranslation } from "react-i18next";

export default function Why() {
  const { t } = useTranslation();

  return (
    <section>
      <div className="container py-12 md:py-20">
        <div className="col-center mb-12 gap-7">
          <div className="col-center w-full gap-5">
            <h4 className="flex-center text-Aqua-300 rounded-md p-1 text-sm font-medium shadow-[0px_1px_2px_0px_#0D0D120F]">
              <svg
                width="21"
                height="20"
                viewBox="0 0 21 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.25 2.5L3.75 11.5H10.5L9.75 17.5L17.25 8.5H10.5L11.25 2.5Z"
                  stroke="#0D3BBA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {t("why_heading_title")}
            </h4>
            <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              {t("why_title")}
            </h2>
            <p className="text-Grey-500 max-w-[960px] text-center text-sm font-normal md:text-base">
              {t("why_desc")}
            </p>
          </div>
        </div>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src={Why1} alt="icon" />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {t("why_1_title")}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {t("why_1_desc")}
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src={Why2} alt="icon" />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {t("why_2_title")}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">{t("why_2_desc")}</p>
              </div>
            </div>
          </div>
          <div className="w-full">
            <Image src={WhyImage} alt="why image" className="rounded-lg" />
          </div>
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src={Why3} alt="icon" />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {t("why_3_title")}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {t("why_3_desc")}
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src={Why4} alt="icon" />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {t("why_4_title")}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {t("why_4_desc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
