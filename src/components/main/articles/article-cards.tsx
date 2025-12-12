import BaseButton from "@/components/ui/buttons/base-button";
import { ArrowDownLeft } from "lucide-react";

export default function ArticleCards() {
  return (
    <div className="mt-6 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="col-start border-Grey-200 w-full gap-6 overflow-hidden rounded-2xl border"
        >
          <div className="flex-center bg-Grey-25 h-40 w-full text-center uppercase md:h-60">
            Image goes in here
          </div>
          <div className="col-start w-full gap-3 p-4">
            <h2 className="text-xl font-bold md:text-2xl">
              Planning ahead for the team to reach your goal faster
            </h2>
            <p className="text-Grey-600 w-[336px] truncate text-base font-normal">
              You&apos;ll get a guaranteed free lifetime update ✨ and we will
              keep updating and improving to the latest Figma features!
            </p>
            <BaseButton
              href={`/articles/${idx + 201}`}
              className="border-Grey-100 text-Grey-900! flex-center hover:bg-Grey-200! mt-3 w-full gap-2 border bg-white! py-2!"
            >
              <span>Read more</span>
              <ArrowDownLeft className="rotate-180" />
            </BaseButton>
          </div>
        </div>
      ))}
    </div>
  );
}
