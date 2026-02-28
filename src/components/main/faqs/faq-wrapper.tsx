"use client";
import Link from "next/link";
import FaqTab from "./faq-tab";
import FaqSection from "./faq-section";
import {
  BUSINESS_FAQS,
  DRIVERS_PRICING_FAQS,
  GENERAL_FAQS,
  PERSONAL_FAQS,
} from "@/mocks/constants";

export default function FaqWrapper({ currentTab }: { currentTab: string }) {
  const data =
    currentTab === "general"
      ? GENERAL_FAQS
      : currentTab === "personal"
        ? PERSONAL_FAQS
        : currentTab === "business"
          ? BUSINESS_FAQS
          : currentTab === "drivers-pricing-policy"
            ? DRIVERS_PRICING_FAQS
            : [];

  return (
    <section className="w-full py-16">
      <div className="col-center container gap-10 py-16 md:py-24">
        <div className="col-center gap-2">
          <h6 className="text-Aqua-300 text-sm font-bold uppercase">FAQs</h6>
          <h2 className="text-center text-4xl font-bold lg:max-w-100 lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="col-center mx-auto w-full max-w-198 gap-8">
          <FaqTab currentTab={currentTab} />
          <FaqSection data={data} />
          <div className="flex-between w-full px-4">
            <p className="text-Grey-900 text-sm font-medium">
              Need more help?{" "}
              <Link href="/support" className="text-Aqua-300">
                contact us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
