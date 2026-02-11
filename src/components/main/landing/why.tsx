"use client";

import { getI18nData } from "@/helpers/i18n-helper";
import { WhySchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function Why() {
  const { t } = useTranslation();
  const data = getI18nData<WhySchema>(t, "landing_page", "w_1.s");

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
              {data!.h06}
            </h4>
            <h2 className="max-w-101.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              {data!.h01}
            </h2>
            <p className="text-Grey-500 max-w-240 text-center text-sm font-normal md:text-base">
              {data!.p01}
            </p>
          </div>
        </div>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why1.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {data?.ct_1}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {data?.cd_1}
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why2.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {data?.ct_2}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {data?.cd_2}
                </p>
              </div>
            </div>
          </div>
          <div className="w-full">
            <Image
              src="/images/why.png"
              alt="why image"
              className="rounded-lg"
              width={600}
              height={400}
            />
          </div>
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why3.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {data?.ct_3}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {data?.cd_3}
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why4.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  {data?.ct_4}
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  {data?.cd_4}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
