"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const { back } = useRouter();

  return (
    <button
      onClick={() => back()}
      type="button"
      className="flex-center size-12 rounded-lg bg-white border border-Grey-10"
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
  );
}
