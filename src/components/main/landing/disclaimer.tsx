"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { CountryOfOperationSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function Disclaimer() {
  const { t } = useTranslation();
  const td = getI18nData<CountryOfOperationSchema>(t, "operation", "des_01.s");

  return (
    <section className="w-full">
      <div className="container py-12 md:py-16">
        <div className="border-Grey-100 flex flex-col items-start justify-start gap-6 rounded-xl border p-4 md:flex-row md:items-center md:p-6">
          <Image
            src={"/svgs/info.svg"}
            alt="info icon"
            width={80}
            height={80}
          />
          <p className="text-Grey-500 text-base font-normal md:text-lg">
            <span className="text-Grey-900">{td?.dis_01}: </span> {td?.dis_c_02}
          </p>
        </div>
      </div>
    </section>
  );
}
