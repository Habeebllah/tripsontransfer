"use client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { settingsTabs } from "./routes";

export default function SettingsTab({ currentTab }: { currentTab: string }) {
  const { push } = useRouter();

  return (
    <div className="border-Grey-50 h-full self-start rounded-xl border lg:sticky lg:top-0">
      <h2 className="text-Grey-900 p-4 text-lg font-medium md:text-xl">
        Settings
      </h2>
      <nav className="flex flex-col items-start justify-start">
        {settingsTabs.map((tab, index) => (
          <button
            type="button"
            key={index}
            onClick={() => push(`/carrier/settings?tab=${tab.query}`)}
            className={cn(
              "flex-start w-full gap-4 px-4 py-3 text-start text-sm",
              currentTab === tab.query
                ? "bg-Aqua-0 text-Aqua-300 font-medium"
                : "text-Grey-600",
            )}
          >
            {tab.icon()} <span>{tab.text}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
