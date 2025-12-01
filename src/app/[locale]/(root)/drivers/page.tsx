import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import WhyImage from "/public/images/driver-why.png";
import Why1 from "/public/svgs/driver-1.svg";
import Why2 from "/public/svgs/driver-2.svg";
import Why3 from "/public/svgs/driver-3.svg";
import Why4 from "/public/svgs/driver-4.svg";
import DriversHero from "@/components/main/landing/drivers/drivers-hero";

export const metadata: Metadata = {
  title: "For Drivers",
};

export default function page() {
  return (
    <main>
      <DriversHero />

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
                    Choose Your Hours
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Work when it suits you—day, night, weekends. Accept rides
                    that match your own routine without minimum or maximum
                    limits.
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why2} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Transparent & Fair Pay
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    We guarantee clear rates—what you see is what you earn. No
                    surprises or phantom deductions.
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
                    More Rides, More Income
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Tap into our growing user base. Receive ride requests
                    automatically in your preferred geofenced area.
                  </p>
                </div>
              </div>
              <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
                <Image src={Why4} alt="icon" />
                <div className="col-start gap-4">
                  <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                    Tools & Support You Can Trust
                  </h3>
                  <p className="text-Grey-500 text-sm font-normal md:text-base">
                    Access real-time trip tracking, driver ratings, local
                    support, and a dashboard that makes managing rides easy.
                  </p>
                </div>
              </div>
            </div>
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
              <span className="text-Grey-900">DISCLAIMER: </span>
              GetTranzport, together with its mobile app, operates as a booking
              platform that connects passengers with independent transport
              service providers. All transportation services are delivered
              directly by these providers to clients and are independent of the
              GetTranzport platform. GetTranzport does not control or dictate
              the terms and conditions under which transport services are
              offered. Our role is solely that of an intermediary — facilitating
              the booking process, not delivering the transport services
              themselves.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
