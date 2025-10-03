"use client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const profileTabs = [
  {
    query: "about-me",
    text: "About me",
  },
  {
    query: "payment",
    text: "Payment",
  },
  {
    query: "delete-account",
    text: "Delete account",
  },
];

export default function ProfileTab({ currentTab }: { currentTab: string }) {
  const { push } = useRouter();

  return (
    <div className="h-full self-start lg:sticky lg:top-0">
      <nav className="flex flex-col items-start justify-start gap-y-4">
        {profileTabs.map((tab, index) => (
          <button
            type="button"
            key={index}
            onClick={() =>
              push(`/user/profile?tab=${tab.query}&authenticated=true`)
            }
            className={cn(
              "w-full max-w-[251px] rounded-xl px-4 py-3 text-start text-sm",
              currentTab === tab.query
                ? "text-Primary-300 border-Grey-100 border font-semibold"
                : "text-Grey-400 hover:text-Primary-300 font-medium",
            )}
          >
            {tab.text}
          </button>
        ))}
      </nav>
    </div>
  );
}
