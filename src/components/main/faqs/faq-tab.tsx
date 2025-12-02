"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const faqTabs = [
  { tab: "general", text: "General" },
  { tab: "personal", text: "Personal" },
  { tab: "business", text: "Business" },
  { tab: "drivers-pricing-policy", text: "Drivers & Pricing Policy" },
];

export default function FaqTab({ currentTab }: { currentTab: string }) {
  const { push } = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-center md:flex-nowrap w-full rounded-full border border-[#CFD2D6] bg-white p-1">
      {faqTabs.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => push(`/faqs?tab=${tab.tab}`)}
          className={cn(
            "rounded-full px-6 md:px-4 py-2 text-sm font-semibold sm:w-[30%] md:w-[40%]",
            tab.tab === currentTab
              ? "bg-Grey-900 text-white"
              : "text-Grey-700 bg-transparent",
          )}
        >
          {tab.text}
        </button>
      ))}
    </div>
  );
}
