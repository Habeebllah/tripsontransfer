"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type RequestTabsProps = {
  currentTab: "new-request" | "my-request-offer";
};

const requestsTab = [
  {
    path: "new-request",
    text: "New Request",
  },
  {
    path: "my-request-offer",
    text: "With my offer",
  },
];

export default function RequestTabs({ currentTab }: RequestTabsProps) {
  const { push } = useRouter();

  return (
    <nav className="flex-start border-Grey-100 w-full border-b">
      {requestsTab.map((request, idx) => (
        <button
          key={idx}
          onClick={() => push(`/carrier/request?tab=${request.path}`)}
          className={cn(
            "px-6 py-2 text-sm font-semibold sm:px-10 sm:text-base",
            request.path === currentTab
              ? "border-Aqua-300 text-Aqua-300 border-b"
              : "text-Grey-500",
          )}
        >
          {request.text}
        </button>
      ))}
    </nav>
  );
}
