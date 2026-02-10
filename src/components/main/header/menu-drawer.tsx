"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import InfoModal from "./modals/info-modal";
import { useMenuDrawerI18n } from "@/hooks/use-application-translation";
import { SERVICE_ICON_MAP, SERVICE_QUERY_MAP } from "./routes";

export default function MenuDrawer() {
  const { t } = useTranslation();
  const menu = useMenuDrawerI18n(t);

  return (
    <Drawer direction="right">
      <DrawerTrigger>
        <svg
          className="size-6 md:size-8"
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
        className="h-screen min-w-[90%] overflow-x-hidden overflow-y-auto rounded-lg p-0 pb-20 md:right-8! md:my-auto md:max-h-[90vh] md:min-w-161 md:pb-0"
      >
        <DrawerHeader className="w-full p-0!">
          <DrawerTitle className="flex-between w-full"></DrawerTitle>
        </DrawerHeader>
        <div className="grid size-full grid-cols-1 gap-3 overflow-y-auto p-2 md:grid-cols-[1fr_240px]">
          <div className="col-start gap-3 py-3 md:h-full md:overflow-hidden md:hover:overflow-x-hidden md:hover:overflow-y-auto">
            <h3 className="flex-between w-full text-base font-semibold md:text-lg">
              <span>{menu.sections.services.title}</span>
              <DrawerClose className="md:hidden">
                <X />
              </DrawerClose>
            </h3>
            <nav className="border-Grey-50 col-start w-full gap-2 rounded-lg border bg-white px-4 py-3">
              {menu.sections.services.items.map((link) => {
                const Icon = SERVICE_ICON_MAP[link.key];
                const href = SERVICE_QUERY_MAP[link.key];

                return (
                  <DrawerClose key={link.label} asChild>
                    <Link
                      href={href}
                      className="hover:text-Aqua-300 text-Grey-900 flex items-center justify-start gap-2 text-xs font-medium sm:text-sm md:text-base"
                    >
                      <div className="flex-center size-10 rounded-lg border-[#F3F3F5] bg-[#F9F9FA] sm:size-12">
                        <Icon />
                      </div>
                      <span>{link.label}</span>
                      {/* {link.isNew && (
                      <span className="bg-Primary-0 border-Primary-25 flex-center text-Primary-300 gap-1 rounded-full px-1.5 py-0.5 text-xs font-bold uppercase">
                        <span>New</span>
                        <ChevronRight className="size-4" />
                      </span>
                    )} */}
                    </Link>
                  </DrawerClose>
                );
              })}
            </nav>
          </div>
          <div className="bg-Grey-25 flex flex-col items-start justify-start gap-12 rounded-lg px-2 py-4 md:h-full md:justify-between md:overflow-hidden md:hover:overflow-x-hidden md:hover:overflow-y-auto">
            <div className="col-start gap-3">
              <h3 className="text-base font-semibold md:text-lg">
                {menu.sections.company.title}
              </h3>
              <nav className="col-start gap-4">
                {menu.sections.company.items.map((link) => (
                  <DrawerClose key={link.label} asChild>
                    <Link
                      href={link.href}
                      className="hover:text-Aqua-300 text-Grey-600 text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  </DrawerClose>
                ))}
              </nav>
            </div>
            <div className="col-start gap-3">
              <h3 className="text-base font-semibold md:text-lg">
                {menu.sections.blogs.title}
              </h3>
              <nav className="col-start gap-4">
                {menu.sections.blogs.items.map((link) => (
                  <DrawerClose key={link.label} asChild>
                    <Link
                      href={link.href}
                      className="hover:text-Aqua-300 text-Grey-600 text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  </DrawerClose>
                ))}
              </nav>
            </div>

            <div className="col-start gap-3">
              <h3 className="text-base font-semibold md:text-lg">
                {menu.sections.support.title}
              </h3>
              <nav className="col-start gap-4">
                {menu.sections.support.items.map((link) => (
                  <DrawerClose key={link.label} asChild>
                    <Link
                      href={link.href}
                      className="hover:text-Aqua-300 text-Grey-600 text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  </DrawerClose>
                ))}
              </nav>
            </div>
            <div className="col-start gap-3">
              <h3 className="text-base font-semibold md:text-lg">
                {menu.sections.apps.title}
              </h3>
              <Image
                src="/svgs/apple-store.svg"
                alt="applestore"
                width={120}
                height={40}
              />
              <Image
                src="/svgs/google-play.svg"
                alt="playstore"
                width={120}
                height={40}
              />
            </div>
          </div>
        </div>
      </DrawerContent>
      <InfoModal />
    </Drawer>
  );
}
