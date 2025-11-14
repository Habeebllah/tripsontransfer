"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import UserAvatar from "./user-avatar";
import { useTranslation } from "react-i18next";

export default function AuthStatus() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const AUTHENTICATED = searchParams.get("authenticated");

  if (AUTHENTICATED !== "true") {
    return (
      <Link
        href={"?query=auth"}
        className="truncate text-xs font-semibold md:text-base"
      >
        {t("header_auth_title")}
      </Link>
    );
  }

  return <UserAvatar fullName="John Doe" email="johndoe@gmail.com" />;
}
