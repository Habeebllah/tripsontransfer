"use client";

import { cn } from "@/lib/utils";
import { FaqTabData } from "@/types/translation";
import { useRouter } from "next/navigation";

export default function FaqTab({
  currentTab,
  data,
}: {
  currentTab: string;
  data: FaqTabData[];
}) {
  const { push } = useRouter();

  const faqTabs = [
    { tab: "general", text: data[0].label },
    { tab: "personal", text: data[1].label },
    { tab: "business", text: data[2].label },
    { tab: "drivers-pricing-policy", text: data[3].label },
  ];

  return (
    <div className="flex w-full flex-wrap items-center justify-center rounded-full border border-[#CFD2D6] bg-white p-1 md:flex-nowrap">
      {faqTabs.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => push(`/faqs?tab=${tab.tab}`)}
          className={cn(
            "rounded-full px-6 py-2 text-sm font-semibold sm:w-[30%] md:w-[40%] md:px-4",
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
