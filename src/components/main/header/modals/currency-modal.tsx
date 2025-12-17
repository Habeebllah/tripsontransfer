"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { useApplication } from "@/context/application-context";
import { Search, Check, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CURRENCY_LIST } from "@/mocks/constants";

const allCurrencies: CurrencyType[] = CURRENCY_LIST;

export default function CurrencyModal() {
  const { t } = useTranslation();
  const { currency, setCurrency } = useApplication();
  const [searchTerm, setSearchTerm] = useState("");
  const initialCurrencyToShow = 10;
  const [filteredCurrencies, setFilteredCurrencies] = useState<CurrencyType[]>(
    allCurrencies.slice(0, initialCurrencyToShow),
  );

  useEffect(() => {
    setFilteredCurrencies(
      allCurrencies.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.code.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    );
  }, [searchTerm]);

  const handleCurrencyChange = (selectedCurrency: CurrencyType) => {
    setCurrency(selectedCurrency);
  };

  return (
    <Dialog>
      <DialogTrigger className="flex-center text-sm font-semibold sm:text-base">
        <span>{currency.symbol}</span> <ChevronDown className="size-4" />
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">
            {t("header_currency_title")}
          </DialogTitle>
        </DialogHeader>
        <div className="relative w-full p-5">
          <Search className="text-muted-foreground absolute top-8 left-8 h-4 w-4" />
          <input
            type="text"
            placeholder="Search"
            className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
            autoFocus={false}
          />
        </div>
        <div className="w-full p-5 pt-0">
          {filteredCurrencies.map((c) => (
            <DialogClose
              key={c.code}
              className="flex-between w-full cursor-pointer rounded-lg p-2"
              onClick={() => handleCurrencyChange(c)}
            >
              <div className="flex items-center gap-2">
                <span>{c.code}</span>
                <span>{c.symbol}</span>
                <span>{c.name}</span>
              </div>
              {currency.code === c.code && <Check className="h-4 w-4" />}
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
