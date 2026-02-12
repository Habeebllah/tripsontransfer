"use client";
import Link from "next/link";
import FaqTab from "./faq-tab";
import FaqSection from "./faq-section";
import { useTranslation } from "react-i18next";
import { getI18nData } from "@/helpers/i18n-helper";
import { FaqSectionDataSchema } from "@/types/translation";

export default function FaqWrapper({ currentTab }: { currentTab: string }) {
  const { t } = useTranslation();
  const td = getI18nData<FaqSectionDataSchema>(t, "faq", "faq_0.s");

  if (!td) return null;

  const activeTab = td.tabs.find((tab) => tab.key === currentTab) || td.tabs[0];

  const data = activeTab.items;

  return (
    <section className="w-full py-16">
      <div className="col-center container gap-10 py-16 md:py-24">
        <div className="col-center gap-2">
          <h6 className="text-Aqua-300 text-sm font-bold uppercase">
            {td.tag}{" "}
          </h6>
          <h2 className="text-center text-4xl font-bold lg:max-w-100 lg:text-5xl">
            {td.t}
          </h2>
        </div>
        <div className="col-center mx-auto w-full max-w-198 gap-8">
          <FaqTab currentTab={currentTab} data={td.tabs} />
          <FaqSection data={data} />
          <div className="flex-between w-full px-4">
            <p className="text-Grey-900 text-sm font-medium">
              {td.footer.t}{" "}
              <Link href="/support" className="text-Aqua-300">
                {td.footer.link}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
