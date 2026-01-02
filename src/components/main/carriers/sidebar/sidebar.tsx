"use client";
import { useSiderbar } from "@/context/sidebar-context";
import { cn } from "@/lib/utils";
import SidebarLinks from "./sidebar-links";

export default function Sidebar({ type }: { type: "carrier" | "passenger" }) {
  const { openSidebar } = useSiderbar();
  return (
    <aside
      className={cn(
        "lg:border-Grey-100 fixed top-[60px] z-10 h-[92%] transition-all duration-300 lg:static lg:h-full lg:border-r",
        openSidebar
          ? "left-0 opacity-100"
          : "-left-full opacity-0 lg:left-0 lg:opacity-100",
      )}
    >
      <div className="no-scrollbar flex size-full flex-col overflow-y-auto rounded-lg bg-white px-4 pb-4">
        <SidebarLinks type={type} />
      </div>
    </aside>
  );
}
