"use client";

import { useSiderbar } from "@/context/sidebar-context";
import SidebarLink from "./sidebar-link";

export default function SidebarLinks() {
  const { navigation } = useSiderbar();

  return (
    <nav className="py-3">
      {navigation.map((item) => (
        <SidebarLink key={item.name} item={item} />
      ))}
    </nav>
  );
}
