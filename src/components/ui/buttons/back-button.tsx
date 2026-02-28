"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type BackButtonProps = {
  className?: string;
  showTitle?: boolean;
};

export default function BackButton({
  className,
  showTitle = false,
}: BackButtonProps) {
  const { back } = useRouter();

  return (
    <div className="flex-start w-full gap-2">
      <button
        onClick={() => back()}
        type="button"
        className={cn(
          "flex-center border-Grey-10 size-12 rounded-lg border bg-white",
          className,
        )}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 12H5M5 12L12 19M5 12L12 5"
            stroke="#0D0D12"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {showTitle && (
        <span className="text-sm font-medium md:text-base">Go back</span>
      )}
    </div>
  );
}
