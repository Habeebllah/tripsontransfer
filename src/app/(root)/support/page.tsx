import LeftCard from "@/components/main/contact-us/left-card";
import RightCard from "@/components/main/contact-us/right-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Have any question? drop a message",
};

export default function page() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="container">
          <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-10">
            <LeftCard />
            <RightCard />
          </div>
        </div>
      </section>
    </main>
  );
}
