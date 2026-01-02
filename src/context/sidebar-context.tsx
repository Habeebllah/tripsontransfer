"use client";

import ChatIcon from "@/components/main/carriers/sidebar/icons/chat-icon";
import RequestIcon from "@/components/main/carriers/sidebar/icons/request-icon";
import RideIcon from "@/components/main/carriers/sidebar/icons/ride-icon";
import SettingIcon from "@/components/main/carriers/sidebar/icons/setting-icon";
import { createContext, JSX, use, useState } from "react";

export type NavigationItem = {
  name: string;
  href: string;
  icon: () => JSX.Element;
};

type SidebarContextType = {
  navigation: NavigationItem[];
  passengerNavigation: NavigationItem[];
  openSidebar: boolean;
  setOpenSidebar: (value: boolean) => void;
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
};

const SidebarContext = createContext<SidebarContextType>(
  {} as SidebarContextType,
);

export default function SidebarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigation: NavigationItem[] = [
    { name: "Requests", href: "/carrier/request", icon: RequestIcon },
    { name: "Rides", href: "/carrier/rides", icon: RideIcon },
    { name: "Chat", href: "/carrier/chat", icon: ChatIcon },
    { name: "Settings", href: "/carrier/settings", icon: SettingIcon },
  ];

  const passengerNavigation: NavigationItem[] = [
    { name: "Trips", href: "/user/my-orders", icon: RequestIcon },
    { name: "Chat", href: "/user/chat", icon: ChatIcon },
    { name: "Settings", href: "/user/profile", icon: SettingIcon },
  ];

  const [collapsed, setCollapsed] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  const value: SidebarContextType = {
    navigation,
    openSidebar,
    setOpenSidebar,
    collapsed,
    setCollapsed,
    passengerNavigation,
  };

  return <SidebarContext value={value}>{children}</SidebarContext>;
}

export function useSiderbar() {
  const context = use(SidebarContext);

  if (context === undefined) {
    throw new Error("useSiderbar must be used within a SidebarProvider");
  }

  return context;
}
