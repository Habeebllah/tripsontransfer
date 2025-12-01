import Faq from "@/components/main/landing/faq";
import Routine from "@/components/main/landing/routine";
import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import WhyImage from "/public/images/vip-why.png";
import Vehicle from "/public/images/car.png";
import Why1 from "/public/svgs/airport-1.svg";
import Why2 from "/public/svgs/vip.svg";
import Why3 from "/public/svgs/business-3.svg";
import Why4 from "/public/svgs/agent-4.svg";
import { use } from "react";
import VipTransferHero from "@/components/main/landing/vip-transfer/vip-transfer-hero";

export const metadata: Metadata = {
  title: "For Vip Transfer",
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
      <VipTransferHero currentTab={currentTab} />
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
                Why GetTranzport
              </h4>
              <h2 className="max-w-[445px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
                Why Choose <br className="hidden lg:block" /> Our VIP Transfer
              </h2>
            </div>
          </div>
          <div className="grid w-full gap-6 lg:grid-cols-3">
            <div className="col-start gap-6">
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why1} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Top-Tier Fleet
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Ride in ultra-luxury models — meticulously cleaned and
                    prestige branded (or unbranded if you prefer discretion)
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why2} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Professional Chauffeurs
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Your driver meets you with a name-sign, helps with luggage,
                    and maintains absolute decorum.
                  </p>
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
                    Reliable & Premium Service
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    All service providers are verified, vehicles are
                    well-maintained, and service meets high quality benchmarks.
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why4} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Support in Your Language
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    From account management to real-time ride tracking and
                    reporting tools — manage your transfers efficiently and
                    transparently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full">
        <div className="container py-12 md:py-16">
          <Image src={Vehicle} alt="vehicle icon" />
        </div>
      </section>
      <Routine />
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
