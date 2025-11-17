"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { NavigationItem, useSiderbar } from "@/context/sidebar-context";

export default function SidebarLink({ item }: { item: NavigationItem }) {
  const pathname = usePathname();
  const isActive = pathname.includes(item.href);
  const { setOpenSidebar } = useSiderbar();

  return (
    <Link
      key={item.name}
      href={item.href}
      onClick={() => setOpenSidebar(false)}
      className={cn(
        "hover:text-Aqua-300 flex items-center gap-3 rounded-lg px-4 py-4 text-sm transition-colors duration-300 hover:font-medium",
        isActive ? "text-Aqua-300 font-medium" : "text-Grey-600",
      )}
    >
      <item.icon />

      {item.name}
    </Link>
  );
}
