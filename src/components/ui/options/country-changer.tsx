"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import { countryData } from "@/utils/country-data";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useApplication } from "@/context/application-context";

interface CountryChangerProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

const CountryChanger = ({
  value,
  onChange,
  className,
}: CountryChangerProps) => {
  const { userInfo } = useApplication();
  const [currentLocale, setCurrentLocale] = useState(
    value || userInfo?.country || "NG",
  ); // Default to user's country, then Nigeria

  useEffect(() => {
    if (userInfo?.country && !value) {
      setCurrentLocale(userInfo.country);
    }
  }, [userInfo?.country, value]);

  const handleValueChange = (newValue: string) => {
    setCurrentLocale(newValue);
    onChange?.(newValue);
  };

  const selectedCountry = countryData.find(
    (country) => country.code === currentLocale,
  );

  return (
    <Select onValueChange={handleValueChange} value={currentLocale}>
      <SelectTrigger
        className={cn(
          "bg-Grey-10 flex h-12 w-fit items-center justify-center gap-2 border-none px-4 ring-0 outline-none focus:ring-0 data-[state=open]:ring-0",
          className,
        )}
      >
        {selectedCountry && (
          <Image
            src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${currentLocale}.svg`}
            alt={`${currentLocale} flag`}
            width={24}
            height={24}
            className="rounded-full"
          />
        )}
        <SelectValue placeholder="Select Country">
          {selectedCountry?.name}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="max-h-[200px]">
        {countryData.map((country) => (
          <SelectItem key={country.code} value={country.code}>
            <div className="flex items-center gap-2">
              <Image
                src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${country.code}.svg`}
                alt={`${country.code} flag`}
                width={24}
                height={16}
                className="rounded-[2px]"
              />
              <span>
                {country.name} ({country.dial_code})
              </span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CountryChanger;
