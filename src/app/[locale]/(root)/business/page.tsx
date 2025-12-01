import BusinessForm from "@/components/main/landing/business/business-form";
import Faq from "@/components/main/landing/faq";
import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import WhyImage from "/public/images/business-why.png";
import BusinessVehicle from "/public/images/business-vehicle.png";
import Why1 from "/public/svgs/business-1.svg";
import Why2 from "/public/svgs/business-2.svg";
import Why3 from "/public/svgs/business-3.svg";
import Why4 from "/public/svgs/business-4.svg";
import BusinessHero from "@/components/main/landing/business/business-hero";

export const metadata: Metadata = {
  title: "For Business",
};

const faqQuestions = [
  {
    id: 1,
    title: "Can I set up payments on invoice?",
    content:
      "Yes — for approved business partners, we offer monthly invoicing or scheduled billing as needed.",
  },
  {
    id: 2,
    title: "What if I need multiple transfers at once?",
    content:
      "We support bulk bookings and recurring reservations, ideal for corporate shuttles, events, or airport transfers.",
  },
  {
    id: 3,
    title: "Are there volume discounts or special rates?",
    content:
      "Absolutely — the more you travel, the better the pricing. Custom rates are possible based on partnership scale.",
  },
];

export default function page() {
  return (
    <main>
      <section className="bg-Primary-25 bg-[url('/images/business.png')] bg-cover bg-center bg-no-repeat text-white">
        <div className="container py-16 md:py-24">
          <div className="flex size-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
            <BusinessHero />
            <div className="w-full max-w-[480px]">
              <div className="col-start w-full gap-5 rounded-2xl border bg-[#DDDDDD3D] px-2 py-5 shadow-[2px_4px_8px_0px_#00000014] backdrop-blur-[6px] md:p-5">
                <div className="col-start gap-1 px-4 lg:px-0">
                  <h2 className="text-lg font-bold md:text-xl lg:text-2xl">
                    Join Us
                  </h2>
                  <p className="text-sm font-normal md:text-base">
                    Get a discount of up to 10% on all corporate transfers in
                    the first 2 months of your registration
                  </p>
                </div>
                <div className="w-full">
                  <BusinessForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
              <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
                Why Partner with Us
              </h2>
            </div>
          </div>
          <div className="grid w-full gap-6 lg:grid-cols-3">
            <div className="col-start gap-6">
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why1} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Customised Travel & Billing
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Get rates and invoicing designed for your organization’s
                    needs — clear billing, flexible payment terms.
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why2} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Scale with Ease
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Whether it’s single-day events or ongoing transport for
                    staff & clients, we have the capacity and network globally.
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
                    Maintain high standards: verified vehicles, professional
                    drivers, and service consistent with your brand’s
                    reputation.
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why4} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Dedicated Support & Technology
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
          <Image src={BusinessVehicle} alt="business vehicle icon" />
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
