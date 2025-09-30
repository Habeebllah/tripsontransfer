"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import countries from "@/utils/country.json";

const CountryChanger = () => {
  const [currentLocale, setCurrentLocale] = useState("US");

  return (
    <Select
      onValueChange={(value) => setCurrentLocale(value)}
      value={currentLocale}
    >
      <SelectTrigger className="w-fit border outline-none">
        <SelectValue placeholder="Select Country" />
      </SelectTrigger>
      <SelectContent>
        {Object.keys(countries).map((countryCode) => (
          <SelectItem key={countryCode} value={countryCode}>
            {countries[countryCode as keyof typeof countries]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CountryChanger;
