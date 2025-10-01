"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

type FaqSectionType = {
  data: { id: number; title: string; content: string }[];
};

export default function FaqSection({ data }: FaqSectionType) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    if (idx === openFaq) {
      setOpenFaq(null);
    } else {
      setOpenFaq(idx);
    }
  };

  return (
    <div className="col-start mx-auto w-full gap-y-3 text-[#A2A2A2]">
      {data.map((question, idx) => (
        <button
          key={idx}
          onClick={() => toggleFaq(idx)}
          className="w-full rounded-2xl border border-[#E7E8EA] p-3 text-start outline-none"
        >
          <div className="flex w-full items-center justify-between select-none">
            <h4
              className={cn(
                "text-base font-semibold md:text-lg",
                openFaq === idx ? "text-Aqua-300" : "text-Grey-900",
              )}
            >
              {question.title}
            </h4>
            <div className="flex-center size-10 border border-[#E7E8EA] rounded-full">
              <ChevronDown
                className={`text-base text-inherit ${
                  openFaq === idx ? "rotate-180" : "rotate-0"
                } transition-all duration-300`}
              />
            </div>
          </div>
          <p
            className={cn(
              "w-full overflow-hidden rounded-xl text-sm font-medium transition-all duration-300 md:text-base lg:font-medium text-Grey-700",
              openFaq === idx ? "max-h-[1000px] py-3" : "max-h-0",
            )}
            dangerouslySetInnerHTML={{ __html: question.content }}
          />
        </button>
      ))}
    </div>
  );
}
