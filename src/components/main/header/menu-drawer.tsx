"use client";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { X } from "lucide-react";
import AppleStore from "/public/svgs/apple-store.svg";
import PlayStore from "/public/svgs/google-play.svg";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getMenuDrawerLinks } from "./routes";
import CarrierLinks from "./carrier/carrier-links";

export default function MenuDrawer() {
  const { t } = useTranslation();
  const menuDrawerLinks = getMenuDrawerLinks(t);

  return (
    <Drawer direction="right">
      <DrawerTrigger>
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
            fill="currentColor"
          />
        </svg>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={undefined}
        className="max-h-screen min-w-[310px] overflow-x-hidden overflow-y-auto p-0"
      >
        <DrawerHeader className="w-full">
          <DrawerTitle className="flex-between w-full">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.2383 4.17383H11.2476L11.2383 4.19238V4.17383Z"
                fill="#14E067"
              />
              <path
                d="M19.8075 4.19238L10.4812 25.0712H3.77507L10.291 10.4857H0L2.81043 4.19238H19.8075Z"
                fill="#1F0F94"
              />
              <path
                d="M27.7145 6.62695C23.369 6.62695 19.4316 9.18232 17.66 13.1475L11.2461 27.5012H15.6565C17.0525 27.5012 18.3186 26.6803 18.889 25.4049L23.0815 16.0183C23.9209 14.1354 25.7945 12.9203 27.8583 12.9203H29.0038L31.8188 6.62695H27.7145ZM16.2687 25.2658H15.2484L16.4264 22.627H17.4467L16.2687 25.2658ZM17.7574 21.9359H16.7371L17.8084 19.5336H18.8287L17.7574 21.9359ZM19.1394 18.8426H18.1191L19.1904 16.4449H20.2107L19.1394 18.8426ZM20.7162 15.318L20.5215 15.7493H19.5012L20.0299 14.562C20.22 14.1354 20.4426 13.7272 20.6977 13.347H21.9731C21.4675 13.9313 21.0409 14.5899 20.7162 15.318ZM22.6687 12.6606H21.2125C21.7087 12.053 22.2884 11.5197 22.9331 11.0791H25.4188C24.4032 11.4084 23.4664 11.951 22.6687 12.6606ZM27.4548 10.3835H24.1342C25.2333 9.86405 26.453 9.58116 27.7145 9.58116H27.8119L27.4548 10.3835Z"
                fill="#14E067"
              />
            </svg>

            <DrawerClose>
              <X />
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="col-start h-[90vh] gap-4 overflow-y-auto p-3">
          <CarrierLinks />
          <Image src={AppleStore} alt="applestore" />
          <Image src={PlayStore} alt="playstore" />

          <nav className="col-start gap-3 px-4 md:px-6">
            {menuDrawerLinks.map((link) => (
              <DrawerClose key={link.text} asChild>
                <Link
                  href={link.href}
                  className="hover:text-Aqua-300 text-base font-medium text-gray-700"
                >
                  {link.text}
                </Link>
              </DrawerClose>
            ))}
          </nav>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
