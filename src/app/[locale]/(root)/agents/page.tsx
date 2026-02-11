import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import Image from "next/image";
import Disclaimer from "@/components/main/landing/disclaimer";
import AgentHero from "@/components/main/landing/agents/agent-hero";
import AgentWhy from "@/components/main/landing/agents/agent-why";
import BusinessFaq from "@/components/main/landing/business/business-faq";

export const metadata: Metadata = {
  title: "For Agents",
};

export default function page() {
  return (
    <main>
      <AgentHero />
      <AgentWhy />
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
