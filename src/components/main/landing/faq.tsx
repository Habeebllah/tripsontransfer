"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const FAQ_DATA = [
  {
    title: "How do I book a transfer?",
    content:
      "Simply enter your pickup and drop-off details, select your vehicle type, review the fare, and confirm your booking in minutes.",
  },
  {
    title: "Are prices fixed or subject to change?",
    content:
      "All prices shown are upfront and fixed. There are no hidden charges — what you see is what you pay.",
  },
  {
    title: "Can I modify or cancel my booking?",
    content:
      "Yes. You can easily modify or cancel a booking through your account dashboard. Cancellation policies may vary by trip type.",
  },
  {
    title: "How are drivers selected?",
    content:
      "All drivers are verified professionals with valid licenses and well-maintained vehicles to ensure safety, reliability, and comfort.",
  },
];

type FaqSectionType = {
  data?: { title: string; content: string }[];
};

export default function Faq({ data }: FaqSectionType) {
  const faqLinks = data || FAQ_DATA;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="faq" className="text-Gray-900 w-full bg-white">
      <div className="container py-16">
        <div className="grid w-full gap-6 lg:grid-cols-[403px_1fr]">
          {/* Sidebar Info */}
          <div className="flex w-full flex-col items-center justify-center gap-6 lg:items-start lg:justify-start">
            <h6 className="text-Aqua-300 text-center text-sm font-bold uppercase lg:text-start">
              common questions
            </h6>
            <h2 className="text-center text-4xl font-bold lg:text-start lg:text-5xl">
              Frequently asked questions
            </h2>
            <Link href="/support" className="flex items-start gap-2">
              <div className="border-Aqua-25 bg-Aqua-0 flex size-12 items-center justify-center rounded-full border">
                <svg
                  width="20"
                  height="21"
                  viewBox="0 0 20 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.66797 10.889C1.66797 6.28662 5.39893 2.55566 10.0013 2.55566C14.6036 2.55566 18.3346 6.28662 18.3346 10.889C18.3346 15.4913 14.6036 19.2223 10.0013 19.2223H1.66797L4.10874 16.7816C2.60071 15.2735 1.66797 13.1902 1.66797 10.889ZM5.69166 17.5557H10.0013C13.6832 17.5557 16.668 14.5709 16.668 10.889C16.668 7.2071 13.6832 4.22233 10.0013 4.22233C6.3194 4.22233 3.33464 7.2071 3.33464 10.889C3.33464 12.6827 4.044 14.3597 5.28726 15.6031L6.46577 16.7816L5.69166 17.5557ZM6.66797 11.7223H13.3346C13.3346 13.5632 11.8422 15.0557 10.0013 15.0557C8.16035 15.0557 6.66797 13.5632 6.66797 11.7223Z"
                    fill="#0D3BBA"
                  />
                </svg>
              </div>
              <div className="flex flex-col items-start gap-1">
                <h5 className="text-Grey-900 text-base font-bold">
                  Help desk{" "}
                  <span className="bg-Aqua-0 text-Aqua-300 rounded-full px-2 py-1 text-sm">
                    LIVE CHAT
                  </span>
                </h5>
                <p className="text-Grey-700 text-sm font-normal">
                  Contact with customer services.
                </p>
              </div>
            </Link>
          </div>

          {/* Accordion List */}
          <div className="ml-auto flex w-full flex-col items-start gap-y-3 lg:max-w-[90%]">
            {faqLinks.map((question, idx) => (
              <button
                key={idx}
                onClick={() => toggleFaq(idx)}
                className="w-full rounded-2xl border border-[#E7E8EA] p-3 text-start outline-none"
              >
                <div className="flex w-full items-center justify-between select-none">
                  <h4 className="max-w-127.75 text-base font-semibold md:text-lg">
                    {question.title}
                  </h4>
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg transition-colors",
                      openFaq === idx ? "bg-[#F3F3F5]" : "bg-transparent",
                    )}
                  >
                    {openFaq === idx ? (
                      <Minus className="size-5" />
                    ) : (
                      <Plus className="size-5" />
                    )}
                  </span>
                </div>
                <p
                  className={cn(
                    "w-full overflow-hidden text-sm font-normal transition-all duration-300 md:text-base",
                    openFaq === idx
                      ? "max-h-96 py-2 opacity-100"
                      : "max-h-0 opacity-0",
                  )}
                >
                  {question.content}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
