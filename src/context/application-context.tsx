"use client";

import { createContext, use, useEffect, useState, ReactNode } from "react";

interface UserInfo {
  ip: string;
  country: string;
  region: string;
  city: string;
}

interface ApplicationContextType {
  userInfo: UserInfo | null;
  setUserInfo: (userInfo: UserInfo) => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined,
);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  // ✅ IP INFO ONLY (NO CURRENCY SIDE EFFECTS)
  useEffect(() => {
    fetch("https://ipinfo.io/json")
      .then((res) => res.json())
      .then((data) => {
        setUserInfo({
          ip: data.ip,
          country: data.country,
          region: data.region,
          city: data.city,
        });
      })
      .catch((err) => {
        console.error("Failed to fetch IP info:", err);
      });
  }, []);

  return (
    <ApplicationContext.Provider
      value={{
        userInfo,
        setUserInfo,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplication() {
  const context = use(ApplicationContext);
  if (!context) {
    throw new Error(
      "useApplication must be used within an ApplicationProvider",
    );
  }
  return context;
}
