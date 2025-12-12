import ResourcesSection from "@/components/main/resources/resource-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Resources",
};

export default function page() {
  return (
    <main>
      <ResourcesSection />
    </main>
  );
}
