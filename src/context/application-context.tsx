"use client";

import { createContext, use, useState, ReactNode, useEffect } from "react";

export type DistanceUnit = "km" | "mi";

interface UserInfo {
  ip: string;
  country: string;
  region: string;
  city: string;
}

export type Currency = {
  code: string;
  symbol: string;
  name: string;
};

export type Language = {
  code: string;
  name: string;
  flag: string;
};

interface ApplicationContextType {
  distanceUnit: DistanceUnit;
  setDistanceUnit: (unit: DistanceUnit) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  userInfo: UserInfo | null;
  setUserInfo: (userInfo: UserInfo) => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined,
);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>("km");
  const [currency, setCurrency] = useState<Currency>({
    code: "USD",
    symbol: "$",
    name: "U.S. Dollar",
  });
  const [language, setLanguage] = useState<Language>({
    code: "en",
    name: "English",
    flag: "/svgs/flags/usa.svg",
  });

  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    // Fetch user's IP address and location details
    fetch("https://ipinfo.io/json")
      .then((response) => response.json())
      .then((data) => {
        setUserInfo({
          ip: data.ip,
          country: data.country,
          region: data.region,
          city: data.city,
        });
      })
      .catch((error) => console.error("Error fetching IP info:", error));
  }, []);

  return (
    <ApplicationContext.Provider
      value={{
        distanceUnit,
        setDistanceUnit,
        currency,
        setCurrency,
        language,
        setLanguage,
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
  if (context === undefined) {
    throw new Error(
      "useApplication must be used within an ApplicationProvider",
    );
  }
  return context;
}
