import Faq from "@/components/main/landing/faq";
import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import { use } from "react";
import DestinationsHero from "@/components/main/landing/destinations/destinations-hero";
import DestinationsAvailableCountries from "@/components/main/landing/destinations/destinations-available-countries";
import Disclaimer from "@/components/main/landing/disclaimer";

export const metadata: Metadata = {
  title: "For Destinations",
};

const faqQuestions = [
  {
    id: 1,
    title: "How often do I get paid?",
    content:
      "Payments are processed weekly (or more often, depending on region) once your earnings reach a minimum threshold.",
  },
  {
    id: 2,
    title: "Is there a loyalty or bonus plan?",
    content:
      "Yes — agents who reach performance milestones unlock higher commission rates and bonuses.",
  },
  {
    id: 3,
    title: "Can I promote multiple vehicle types?",
    content:
      "Absolutely. You can refer rides across all vehicle classes available in your region.",
  },
  {
    id: 4,
    title: "What support do I get?",
    content:
      "You’ll have access to multilingual support, training resources, and a dedicated partner manager.",
  },
];

export default function Page(props: {
  searchParams: Promise<{ tab: string }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "ride";

  return (
    <main>
      <DestinationsHero currentTab={currentTab} />
      <DestinationsAvailableCountries />
      <Testimony
        // title={
        //   <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
        //     Our Partners, Their Success
        //   </h2>
        // }
      />
      <Disclaimer />
      <Faq data={faqQuestions} />
    </main>
  );
}
