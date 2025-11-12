"use client";

import { cn } from "@/lib/utils";
import { MoveLeft, MoveRight } from "lucide-react";
import Image from "next/image";
import { useRef, useCallback, useState, useEffect } from "react";

const userCategories = [
  {
    title: "As Carrier",
    desc: `A "GetTranzport carrier" is an independent transportation company or driver who partners with the GetTranzport.com online marketplace to offer their services for private transfers, long-distance trips, airport pick-up & drop-off services, and chauffeured rides. GetTranzport acts as an intermediary, connecting passengers with these carriers who provide a range of vehicles, from economy to premium classes of vehicles, and set their own prices. Passengers can view each carrier's profiles, driver's vehicle's photo, and driver's ratings before booking to find a suitable and safe ride according to his/her budget.`,
    source: "/images/users/1.png",
  },
  {
    title: "As Driver",
    desc: "A GetTranzport driver is an independent contractor who uses the GetTranzport app to find and complete Passenger's transport requests, which are booked instantly or in advance. <br> Drivers can register through the app or website to receive ride requests, bid on them, and choose which ones to accept to maximize earnings on weekly basis. Drivers are responsible for their own vehicle maintenance and must adhere to GetTranzport's safety guidelines on professionalism and compliance to maintain their rating and avoid penalties.",
    source: "/images/users/2.png",
  },
  {
    title: "As Passenger",
    desc: 'A "GetTranzport passenger" is a customer who uses the GetTranzport.com online marketplace to book private transfers, long-distance trips, airport pick-up & drop-off services, chauffeur-driven rides. <br> These passengers can book various services, such as airport transfers, city rides, or longer intercity journeys, and can view vehicle details, photos, and driver ratings before booking. The platform also allows for features like live location sharing & messaging with the driver and customer support.',
    source: "/images/users/3.png",
  },
  {
    title: "As Business Agent",
    desc: 'A "GetTranzport business agent" is a term that can refer to a driver or transportation company that is partnered with GetTranzport.com, a global online marketplace for passenger trip transfers and chauffeured car rentals. <br> These agents act as the service providers, connecting with passengers through the platform to offer their vehicles and services for airport transfers, hourly car rentals, and other transportation needs. The platform connects them with passengers who can then book rides at competitive prices.',
    source: "/images/users/4.png",
  },
];

export default function UsersSection() {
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
          Who uses GetTranzport
        </h2>
      </div>
      <div className="relative p-1 sm:px-5">
        <div
          className="no-scrollbar inline-flex w-full gap-6 overflow-x-auto scroll-smooth pb-20 whitespace-nowrap"
          ref={scrollRef}
        >
          {userCategories.map((cat, idx) => (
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
