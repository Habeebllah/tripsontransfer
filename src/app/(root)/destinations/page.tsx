import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import DestinationsHero from "@/components/main/landing/destinations/destinations-hero";
import DestinationsAvailableCountries from "@/components/main/landing/destinations/destinations-available-countries";
import Disclaimer from "@/components/main/landing/disclaimer";
import DestinationFaq from "@/components/main/landing/destinations/destination-faq";

export const metadata: Metadata = {
  title: "For Destinations",
};

export default function Page() {
  return (
    <main>
      <DestinationsHero />
      <DestinationsAvailableCountries />
      <Testimony />
      <Disclaimer />
      <DestinationFaq />
    </main>
  );
}
