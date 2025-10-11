"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import UserAvatar from "./user-avatar";

export default function AuthStatus() {
  const searchParams = useSearchParams();
  const AUTHENTICATED = searchParams.get("authenticated");

  if (AUTHENTICATED !== "true") {
    return (
      <Link
        href={"?query=auth"}
        className="truncate text-xs font-semibold md:text-base"
      >
        Login / Sign up
      </Link>
    );
  }

  return <UserAvatar fullName="John Doe" email="johndoe@gmail.com" />;
}
