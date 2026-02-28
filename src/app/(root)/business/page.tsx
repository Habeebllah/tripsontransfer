import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import BusinessHero from "@/components/main/landing/business/business-hero";
import Disclaimer from "@/components/main/landing/disclaimer";
import BusinessFaq from "@/components/main/landing/business/business-faq";
import Image from "next/image";
import BusinessWhy from "@/components/main/landing/business/business-why";

export const metadata: Metadata = {
  title: "For Business",
};

export default function page() {
  return (
    <main>
      <section className="bg-Primary-25 bg-[url('/images/business.png')] bg-cover bg-center bg-no-repeat text-white">
        <div className="container py-16 md:py-24">
          <div className="flex size-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
            <BusinessHero />
          </div>
        </div>
      </section>
      <BusinessWhy />
      <section className="w-full">
        <div className="container py-12 md:py-16">
          <div className="flex-center w-full">
            <Image
              src="/images/business-vehicle.png"
              alt="business vehicle icon"
              width={800}
              height={400}
            />
          </div>
        </div>
      </section>
      <Testimony />
      <Disclaimer />
      <BusinessFaq />
    </main>
  );
}
