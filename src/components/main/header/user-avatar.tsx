"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // <-- import this
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import GetUserName from "./get-user-name";
import Logout from "./logout";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { getI18nData } from "@/helpers/i18n-helper";
import { RelatedUI } from "@/types/translation";

const UserAvatar: React.FC<AuthUserData> = ({
  fullName,
  email,
  profilePicture,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();
  const td = getI18nData<RelatedUI>(t, "related_content", "ui");

  const links = [
    {
      href: "/user/my-orders",
      label: td?.s4.v1 || "Passenger account",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 16.75V15.25C16 14.4544 15.6839 13.6913 15.1213 13.1287C14.5587 12.5661 13.7956 12.25 13 12.25H7C6.20435 12.25 5.44129 12.5661 4.87868 13.1287C4.31607 13.6913 4 14.4544 4 15.25V16.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 9.25C11.6569 9.25 13 7.90685 13 6.25C13 4.59315 11.6569 3.25 10 3.25C8.34315 3.25 7 4.59315 7 6.25C7 7.90685 8.34315 9.25 10 9.25Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      href: "/carrier/request",
      label: td?.s4.v2 || "Carrier/Driver account",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 13.5H7.5M17 13.5H16.5M4 17V19H5V17M4 17H5M4 17C3.44772 17 3 16.5523 3 16V13C3 11.3431 4.34315 10 6 10M5 17H13M20 17V19H19V17M20 17H19M20 17C20.5523 17 21 16.5523 21 16V13C21 11.3431 19.6569 10 18 10M19 17H17M6 10H18M6 10L6.51767 7.41165M6 10L5 9M18 10L17.4823 7.41165C17.2019 6.00938 15.9706 5 14.5406 5H9.45941M18 10L19 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        {!profilePicture ? (
          <div className="flex cursor-pointer items-center gap-2">
            <GetUserName fullName={fullName} className="size-10" />
          </div>
        ) : (
          <Image
            src={profilePicture}
            alt="profile picture"
            width={30}
            height={30}
            className="cursor-pointer rounded-full object-cover"
          />
        )}
      </PopoverTrigger>
      <PopoverContent className="w-68.25 rounded-2xl px-0! py-3">
        <div className="flex w-full flex-wrap items-start gap-3 px-4 py-3">
          <div className="flex flex-col items-start justify-start gap-0.5 text-sm font-normal">
            <h4 className="text-base font-semibold md:text-lg">{fullName}</h4>
            <p className="text-Grey-400">{email}</p>
          </div>
        </div>

        {links.map((link) => {
          const isActive =
            (link.href.startsWith("/user") && pathname.includes("/user")) ||
            (link.href.startsWith("/carrier") && pathname.includes("/carrier"));

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex-start w-full gap-4 px-4 py-3 text-start text-sm",
                isActive
                  ? "bg-Aqua-0 text-Aqua-300 font-medium"
                  : "text-Grey-600 hover:text-Aqua-300",
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}

        <Logout fullName={fullName} email={email} />
      </PopoverContent>
    </Popover>
  );
};

export default UserAvatar;
