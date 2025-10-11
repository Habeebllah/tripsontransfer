"use client";
import Link from "next/link";
import USAFlag from "/public/svgs/flags/usa.svg";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import UserAvatar from "./user-avatar";

export default function AuthStatus() {
  const searchParams = useSearchParams();
  const AUTHENTICATED = searchParams.get("authenticated");

  if (AUTHENTICATED !== "true") {
    return (
      <>
        <button className="text-Grey-800 hidden text-base font-semibold md:inline-block">
          <Image src={USAFlag} alt="country flag" />
        </button>
        <Link
          href={"?query=auth"}
          className="truncate text-xs font-semibold md:text-base"
        >
          Login / Sign up
        </Link>
      </>
    );
  }

  return <UserAvatar fullName="John Doe" email="johndoe@gmail.com" />;
}
