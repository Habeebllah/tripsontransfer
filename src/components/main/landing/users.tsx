"use client";

import { cn } from "@/lib/utils";
import { TFunction } from "i18next";
import { MoveLeft, MoveRight } from "lucide-react";
import Image from "next/image";
import { useRef, useCallback, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const userCategories = (t: TFunction) => [
  {
    title: t("carrier_title"),
    desc: t("carrier_desc"),
    source: "/images/users/1.png",
  },
  {
    title: t("driver_title"),
    desc: t("driver_desc"),
    source: "/images/users/2.png",
  },
  {
    title: t("passenger_title"),
    desc: t("passenger_desc"),
    source: "/images/users/3.png",
  },
  {
    title: t("agent_title"),
    desc: t("agent_desc"),
    source: "/images/users/4.png",
  },
];

export default function UsersSection() {
  const { t } = useTranslation();
  const usersLinks = userCategories(t);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = useCallback(() => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0);
      setCanScrollRight(
        scrollRef.current.scrollLeft + scrollRef.current.clientWidth <
          scrollRef.current.scrollWidth,
      );
    }
  }, []);

  useEffect(() => {
    checkScrollability();
    const handleScroll = () => checkScrollability();
    const currentScrollRef = scrollRef.current;
    currentScrollRef?.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      currentScrollRef?.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [checkScrollability]);

  const scroll = useCallback((direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 600 + 24;
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  }, []);

  const scrollLeft = useCallback(() => scroll("left"), [scroll]);
  const scrollRight = useCallback(() => scroll("right"), [scroll]);

  return (
    <section className="bg-Aqua-300 py-12 text-white md:py-20">
      <div className="col-center">
        <h2 className="mb-8 max-w-[305px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
          {t("our_users_title")}
        </h2>
      </div>
      <div className="relative p-1 sm:px-5">
        <div
          className="no-scrollbar inline-flex w-full gap-6 overflow-x-auto scroll-smooth pb-20 whitespace-nowrap"
          ref={scrollRef}
        >
          {usersLinks.map((cat, idx) => (
            <div
              key={idx}
              className="border-Secondary-Neutral flex min-w-[320px] items-start justify-between rounded-2xl border bg-white p-2 lg:min-w-[900px]"
            >
              <div className="col-start w-full max-w-[550px] gap-5 p-3 sm:p-4">
                <h2 className="text-Title-black text-2xl font-semibold md:text-3xl xl:text-4xl">
                  {cat.title}
                </h2>
                <p
                  className="text-Paragraph-dark text-base font-normal whitespace-normal lg:text-lg"
                  dangerouslySetInnerHTML={{ __html: cat.desc }}
                />
              </div>
              <Image
                src={cat.source}
                alt="category image"
                width={318}
                height={400}
                priority
                className="hidden lg:inline-block"
              />
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-2/4 flex -translate-x-2/4 gap-4 p-4">
          <button
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className={cn(
              "text-Aqua-300 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md",
              !canScrollLeft && "cursor-not-allowed opacity-50",
            )}
          >
            <MoveLeft />
          </button>
          <button
            onClick={scrollRight}
            disabled={!canScrollRight}
            className={cn(
              "text-Aqua-300 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md",
              !canScrollRight && "cursor-not-allowed opacity-50",
            )}
          >
            <MoveRight />
          </button>
        </div>
      </div>
    </section>
  );
}
