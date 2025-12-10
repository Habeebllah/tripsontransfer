"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type PaymentTabsProps = {
  currentTab: RequestParamsType;
};

const paymentTab = [
  {
    path: "overview",
    text: "Overview",
  },
  {
    path: "history",
    text: "History",
  },
];

export default function PaymentTabs({ currentTab }: PaymentTabsProps) {
  const { push } = useRouter();

  return (
    <nav className="flex-start border-Grey-100 w-full border-b">
      {paymentTab.map((payment, idx) => (
        <button
          key={idx}
          onClick={() => push(`/carrier/settings?tab=payment&query=${payment.path}`)}
          className={cn(
            "px-6 py-2 text-sm font-semibold sm:px-10 sm:text-base",
            payment.path === currentTab
              ? "border-Aqua-300 text-Aqua-300 border-b"
              : "text-Grey-500",
          )}
        >
          {payment.text}
        </button>
      ))}
    </nav>
  );
}
