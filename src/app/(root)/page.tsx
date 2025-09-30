import Faq from "@/components/main/landing/faq";
import Flight from "@/components/main/landing/flight";
import Hero from "@/components/main/landing/hero";
import Routine from "@/components/main/landing/routine";
import Testimony from "@/components/main/landing/testimony";
import Why from "@/components/main/landing/why";

export default function page() {
  return (
    <main>
      <Hero />
      <Why />
      <Flight />
      <Routine />
      <Testimony />
      <Faq />
    </main>
  );
}
