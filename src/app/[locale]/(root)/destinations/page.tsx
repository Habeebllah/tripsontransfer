import Faq from "@/components/main/landing/faq";
import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import countries from "@/utils/country.json";
import { use } from "react";
import DestinationsHero from "@/components/main/landing/destinations/destinations-hero";

export const metadata: Metadata = {
  title: "For Destinations",
};

const faqQuestions = [
  {
    id: 1,
    title: "How often do I get paid?",
    content:
      "Payments are processed monthly (or more often, depending on region) once your earnings reach a minimum threshold.",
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
      <section>
        <div className="container py-12 md:py-20">
          <div className="col-center mb-12 gap-7">
            <div className="col-center w-full gap-5">
              <h4 className="flex-center text-Aqua-300 text-sm font-medium">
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
                Why GetTranzport
              </h4>
              <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
                Our Extensive Coverage
              </h2>
            </div>
            <ul className="mt-6 grid w-full grid-cols-2 items-start gap-5 px-4 md:grid-cols-3 md:px-8 lg:grid-cols-4">
              {Object.keys(countries).map((countryCode) => (
                <li
                  key={countryCode}
                  value={countryCode}
                  className="text-Grey-800 text-sm font-normal md:text-base"
                >
                  {countries[countryCode as keyof typeof countries]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Testimony
        title={
          <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
            Our Partners, Their Success
          </h2>
        }
      />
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
              <span className="text-Grey-900">DISCLAIMER: </span> GetTranzport,
              together with its mobile app, operates as a booking platform that
              connects passengers with independent transport service providers.
              All transportation services are delivered directly by these
              providers to clients and are independent of the GetTranzport
              platform. GetTranzport does not control or dictate the terms and
              conditions under which transport services are offered. Our role is
              solely that of an intermediary — facilitating the booking process,
              not delivering the transport services themselves.
            </p>
          </div>
        </div>
      </section>
      <Faq data={faqQuestions} />
    </main>
  );
}
