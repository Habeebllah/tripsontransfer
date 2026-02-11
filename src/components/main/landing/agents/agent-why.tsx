"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { BusinessSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function AgentWhy() {
  const { t } = useTranslation();
  const td = getI18nData<BusinessSchema>(t, "agent", "a_0.s");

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
              {td?.w_t0}
            </h4>
            <h2 className="max-w-101.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              {td?.w_t1}
            </h2>
          </div>
        </div>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          <div className="col-start gap-6">
            {td &&
              td.f.slice(0, 2).map((feature, idx) => (
                <div
                  key={idx}
                  className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6"
                >
                  <Image
                    src={`/svgs/agent-${idx + 1}.svg`}
                    alt="icon"
                    width={80}
                    height={80}
                  />
                  <div className="col-start gap-4">
                    <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                      {feature.t}
                    </h3>
                    <p className="text-Grey-500 text-sm font-normal md:text-base">
                      {feature.d}
                    </p>
                  </div>
                </div>
              ))}
          </div>
          <div className="w-full">
            <Image
              src="/images/agent-why.png"
              alt="why image"
              className="rounded-lg"
              width={600}
              height={400}
            />
          </div>
          <div className="col-start gap-6">
            {td &&
              td.f.slice(0, 2).map((feature, idx) => (
                <div
                  key={idx}
                  className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6"
                >
                  <Image
                    src={
                      idx === 2
                        ? "/svgs/business-3.svg"
                        : `/svgs/agent-${idx + 4}.svg`
                    }
                    alt="icon"
                    width={80}
                    height={80}
                  />
                  <div className="col-start gap-4">
                    <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                      {feature.t}
                    </h3>
                    <p className="text-Grey-500 text-sm font-normal md:text-base">
                      {feature.d}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
