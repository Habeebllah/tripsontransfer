"use client";

import { persistCurrency } from "@/lib/actions/set-currency.action.";
import { CURRENCY_COOKIE_KEY } from "@/lib/currency";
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
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CURRENCY_COOKIE_KEY}=`));

    if (!match) return;

    const code = match.split("=")[1] as CurrencyCode;

    if (code in CURRENCIES) {
      setCurrency(CURRENCIES[code]);
    }
  }, []);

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
      AE: "AED",
      AF: "AFN",
      AL: "ALL",
      AM: "AMD",
      CW: "ANG",
      AO: "AOA",
      AR: "ARS",
      AU: "AUD",
      AW: "AWG",
      AZ: "AZN",

      BA: "BAM",
      BB: "BBD",
      BD: "BDT",
      BG: "BGN",
      BH: "BHD",
      BI: "BIF",
      BM: "BMD",
      BN: "BND",
      BO: "BOB",
      BR: "BRL",
      BS: "BSD",
      BT: "BTN",
      BW: "BWP",
      BY: "BYN",
      BZ: "BZD",

      CA: "CAD",
      CD: "CDF",
      CH: "CHF",
      CL: "CLP",
      CN: "CNY",
      CO: "COP",
      CR: "CRC",
      CU: "CUP",
      CV: "CVE",
      CZ: "CZK",

      DK: "DKK",
      DO: "DOP",
      DZ: "DZD",

      EG: "EGP",
      ET: "ETB",
      EU: "EUR",

      FJ: "FJD",
      FK: "FKP",

      GB: "GBP",
      GE: "GEL",
      GH: "GHS",
      GI: "GIP",
      GM: "GMD",
      GN: "GNF",

      HK: "HKD",
      HU: "HUF",

      ID: "IDR",
      IL: "ILS",
      IN: "INR",

      JP: "JPY",

      KE: "KES",
      KR: "KRW",
      KW: "KWD",

      MA: "MAD",
      MX: "MXN",
      MY: "MYR",

      NG: "NGN",
      NO: "NOK",
      NZ: "NZD",

      PH: "PHP",
      PK: "PKR",
      PL: "PLN",

      QA: "QAR",

      RU: "RUB",

      SA: "SAR",
      SE: "SEK",
      SG: "SGD",

      TH: "THB",
      TR: "TRY",
      TZ: "TZS",

      UG: "UGX",
      US: "USD",

      VN: "VND",

      CM: "XAF",
      GA: "XAF",
      TD: "XAF",

      BJ: "XOF",
      CI: "XOF",
      SN: "XOF",

      ZA: "ZAR",
      ZM: "ZMW",
      ZW: "ZWL",
    };

    const hasCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CURRENCY_COOKIE_KEY}=`));
    if (hasCookie) return;

    const code = countryToCurrency[userInfo.country];
    if (!code) return;

    const currency = CURRENCIES[code];
    setCurrency(currency);
    persistCurrency(currency.code as CurrencyCode);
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
