"use client";
import AppLogo from "@/components/ui/app-logo/app-logo";
import { cn } from "@/lib/utils";
import USAFlag from "/public/svgs/flags/usa.svg";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "text-Grey-800 fixed top-0 z-40 w-full transition-all duration-300",
        isScrolled ? "bg-white" : "mt-6",
      )}
    >
      <div className="container">
        <div className="flex-between w-full gap-4 rounded-2xl bg-white px-4 py-2">
          <div>
            <AppLogo />
          </div>
          <div className="flex items-center justify-end gap-5">
            <button className="text-Grey-800 hidden text-base font-semibold md:inline-block">
              $
            </button>
            <button className="text-Grey-800 hidden text-base font-semibold md:inline-block">
              km
            </button>
            <button className="text-Grey-800 hidden text-base font-semibold md:inline-block">
              <Image src={USAFlag} alt="country flag" />
            </button>
            <Link href={"?query=auth"} className="text-xs font-semibold md:text-base truncate">
              Login / Sign up
            </Link>
            <button>
              <svg
                className="size-6 -translate-x-3 md:size-8 md:translate-0"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.5992 21C12.5992 20.2268 13.226 19.6 13.9992 19.6H22.3992C23.1724 19.6 23.7992 20.2268 23.7992 21C23.7992 21.7732 23.1724 22.4 22.3992 22.4H13.9992C13.226 22.4 12.5992 21.7732 12.5992 21ZM4.19922 7.00001C4.19922 6.2268 4.82601 5.60001 5.59922 5.60001H22.3992C23.1724 5.60001 23.7992 6.2268 23.7992 7.00001C23.7992 7.7732 23.1724 8.40001 22.3992 8.40001H5.59922C4.82601 8.40001 4.19922 7.7732 4.19922 7.00001ZM4.19922 14C4.19922 13.2268 4.82601 12.6 5.59922 12.6H22.3992C23.1724 12.6 23.7992 13.2268 23.7992 14C23.7992 14.7732 23.1724 15.4 22.3992 15.4H5.59922C4.82601 15.4 4.19922 14.7732 4.19922 14Z"
                  fill="#15161E"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
