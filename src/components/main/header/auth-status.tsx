"use client";

import UserAvatar from "./user-avatar";
import { useTranslation } from "react-i18next";
import { useAuthentication } from "@/context/authenticaion-context";

interface AuthStatusProps {
  user: UserDataAndAccessToken | undefined;
}

export default function AuthStatus({ user }: AuthStatusProps) {
  const { t } = useTranslation();
  const { openAuthModal } = useAuthentication();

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

  return <UserAvatar fullName={user.fullname || user.email} email={user.email} />;
}
