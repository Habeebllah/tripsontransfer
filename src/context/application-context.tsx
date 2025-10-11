"use client";

import { createContext, use, useState, ReactNode } from "react";

export type DistanceUnit = "km" | "mi";
export type Currency = {
  code: string;
  symbol: string;
  name: string;
};

export type Language = {
  code: string;
  name: string;
  flag: string; // Path to the flag SVG or image
};

interface ApplicationContextType {
  distanceUnit: DistanceUnit;
  setDistanceUnit: (unit: DistanceUnit) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  language: Language;
  setLanguage: (language: Language) => void;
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
    flag: "/svgs/flags/usa.svg", // Default to English (USA flag)
  });

  return (
    <ApplicationContext.Provider
      value={{
        distanceUnit,
        setDistanceUnit,
        currency,
        setCurrency,
        language,
        setLanguage,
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
