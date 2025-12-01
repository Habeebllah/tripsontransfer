"use client";

import UserAvatar from "./user-avatar";
import { useTranslation } from "react-i18next";
import { useAuthentication } from "@/context/authenticaion-context";

export default function AuthStatus() {
  const { t } = useTranslation();
  const { openAuthModal } = useAuthentication();
  const user = false;

  if (!user) {
    return (
      <button
        type="button"
        onClick={openAuthModal}
        className="truncate text-xs font-semibold md:text-base"
      >
        {t("header_auth_title")}
      </button>
    );
  }

  return <UserAvatar fullName="Dummy User" email={"test@test.io"} />;
}
