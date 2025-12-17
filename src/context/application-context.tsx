"use client";

import { CURRENCIES } from "@/mocks/constants";
import { createContext, use, useState, ReactNode, useEffect } from "react";

export type DistanceUnit = "km" | "mi";

interface UserInfo {
  ip: string;
  country: string;
  region: string;
  city: string;
}

interface ApplicationContextType {
  distanceUnit: DistanceUnit;
  setDistanceUnit: (unit: DistanceUnit) => void;
  currency: CurrencyType;
  setCurrency: (currency: CurrencyType) => void;
  userInfo: UserInfo | null;
  setUserInfo: (userInfo: UserInfo) => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined,
);

const CURRENCY_STORAGE_KEY = "app_currency";

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>("km");
  const [currency, setCurrency] = useState<CurrencyType>(CURRENCIES.USD);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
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

  useEffect(() => {
    if (!userInfo) return;

    const countryToCurrency: Record<string, CurrencyCode> = {
      NG: "NGN",
      GH: "GHS",
      US: "USD",
      GB: "GBP",
      CA: "CAD",
      AU: "AUD",
      KE: "KES",
      ZA: "ZAR",
      IN: "INR",
      AE: "AED",
      JP: "JPY",
      CN: "CNY",
    };

    const code = countryToCurrency[userInfo.country];
    if (code) setCurrency(CURRENCIES[code]);
  }, [userInfo]);

  useEffect(() => {
    const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as CurrencyType;

      // Safety check (in case storage is tampered)
      if (parsed.code in CURRENCIES) {
        setCurrency(CURRENCIES[parsed.code as CurrencyCode]);
      }
    } catch {
      localStorage.removeItem(CURRENCY_STORAGE_KEY);
    }
  }, []);

  return (
    <ApplicationContext.Provider
      value={{
        distanceUnit,
        setDistanceUnit,
        currency,
        setCurrency,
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
