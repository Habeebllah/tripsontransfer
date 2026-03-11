"use client";

import UserAvatar from "./user-avatar";
import { useAuthentication } from "@/context/authenticaion-context";

export default function AuthStatus() {
  const { openAuthModal, user } = useAuthentication();

  if (!user || !user.email) {
    return (
      <button
        type="button"
        onClick={openAuthModal}
        className="truncate text-xs font-semibold md:text-base"
      >
        Login/Register
      </button>
    );
  }

  return (
    <UserAvatar
      fullName={user.fullname || user.email}
      email={user.email}
      profilePicture={user.profile_picture}
    />
  );
}
