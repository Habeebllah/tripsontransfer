import FaqWrapper from "@/components/main/faqs/faq-wrapper";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default function Page(props: {
  searchParams: Promise<{ tab: string }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "general";

  return (
    <main>
      <FaqWrapper currentTab={currentTab} />
    </main>
  );
}
