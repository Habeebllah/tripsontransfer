"use client";

import { useSiderbar } from "@/context/sidebar-context";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileMenu({
  type = "carrier",
  className = "lg:hidden",
}: {
  type: "carrier" | "passenger";
  className?: string;
}) {
  const { navigation, passengerNavigation } = useSiderbar();
  const pathname = usePathname();

  const navigationType = type === "carrier" ? navigation : passengerNavigation;

  return (
    <nav
      className={cn(
        "border-Grey-100 fixed bottom-0 flex min-h-14 w-full items-center justify-between border-t bg-white px-3 py-1",
        className,
      )}
    >
      {navigationType.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            "hover:text-Aqua-300 col-center gap-2 rounded-lg py-2 text-sm transition-colors duration-300 hover:font-medium",
            pathname.includes(item.href)
              ? "text-Aqua-300 font-medium"
              : "text-Grey-600",
          )}
        >
          <item.icon />

          {item.name}
        </Link>
      ))}
    </nav>
  );
}
