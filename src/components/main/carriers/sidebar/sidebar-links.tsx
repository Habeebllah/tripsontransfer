"use client";

import { useSiderbar } from "@/context/sidebar-context";
import SidebarLink from "./sidebar-link";

export default function SidebarLinks({
  type = "carrier",
}: {
  type: "carrier" | "passenger";
}) {
  const { navigation, passengerNavigation } = useSiderbar();

  const navigationType = type === "carrier" ? navigation : passengerNavigation;

  return (
    <nav className="py-3">
      {navigationType.map((item) => (
        <SidebarLink key={item.name} item={item} />
      ))}
    </nav>
  );
}
