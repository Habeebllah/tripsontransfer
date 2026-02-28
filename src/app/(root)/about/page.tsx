import AboutUsHero from "@/components/main/landing/about-us/about-us-hero";
import AboutUsMission from "@/components/main/landing/about-us/about-us-mission";
import Faq from "@/components/main/landing/faq";
import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import AboutUsWhatWeOffer from "@/components/main/landing/about-us/about-us-what-we-offer";

export const metadata: Metadata = {
  title: "About Us",
};

export default function page() {
  return (
    <main>
      <AboutUsHero />
      <AboutUsMission />
      <section className="w-full">
        <div className="container py-12 md:py-16">
          <div className="flex-center w-full">
            <Image
              src="/images/car.png"
              alt="vehicle icon"
              width={800}
              height={400}
            />
          </div>
        </div>
      </section>
      <AboutUsWhatWeOffer />
      <Testimony />
      <Faq />
    </main>
  );
}
