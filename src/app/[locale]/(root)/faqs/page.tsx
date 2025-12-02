import FaqSection from "@/components/main/faqs/faq-section";
import FaqTab from "@/components/main/faqs/faq-tab";
import { BUSINESS_FAQS, DRIVERS_PRICING_FAQS, GENERAL_FAQS, PERSONAL_FAQS } from "@/mocks/constants";
import { Metadata } from "next";
import Link from "next/link";
import { use } from "react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default function Page(props: {
  searchParams: Promise<{ tab: string }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "general";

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
    <main>
      <section className="w-full py-16">
        <div className="col-center container gap-10 py-16 md:py-24">
          <div className="col-center gap-2">
            <h6 className="text-Aqua-300 text-sm font-bold uppercase">FAQs </h6>
            <h2 className="text-center text-4xl font-bold lg:max-w-[400px] lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="text-Grey-700 text-center text-base font-medium md:text-lg">
              Majin is a premium (SAAS) web template with fast and easy{" "}
            </p>
          </div>
          <div className="col-center mx-auto w-full max-w-[792px] gap-8">
            <FaqTab currentTab={currentTab} />
            <FaqSection data={data} />
            <div className="flex-between w-full px-4">
              <p className="text-Grey-900 text-sm font-medium">
                Need more help?{" "}
                <Link href="/contact-us" className="text-Aqua-300">
                  contact us
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
