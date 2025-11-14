import Faq from "@/components/main/landing/faq";
import Flight from "@/components/main/landing/flight";
import Hero from "@/components/main/landing/hero";
import Routine from "@/components/main/landing/routine";
import Testimony from "@/components/main/landing/testimony";
import UsersSection from "@/components/main/landing/users";
import Why from "@/components/main/landing/why";
import { Suspense } from "react";

export default function page() {
  return (
    <main>
      <Suspense>
        <Hero />
      </Suspense>
      <Why />
      <Flight />
      <UsersSection />
      <Routine />
      <Testimony />
      <Faq />
    </main>
  );
}
