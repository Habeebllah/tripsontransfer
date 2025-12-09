"use client";

import UserAvatar from "./user-avatar";
import { useTranslation } from "react-i18next";
import { useAuthentication } from "@/context/authenticaion-context";

export default function AuthStatus() {
  const { t } = useTranslation();
  const { openAuthModal, user } = useAuthentication();

  if (!user || !user.email) {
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
  console.log("🚀 ~ AuthStatus ~ user:", user);

  return (
    <UserAvatar
      fullName={user.fullname || user.email}
      email={user.email}
      profilePicture={user.profile_picture}
    />
  );
}
