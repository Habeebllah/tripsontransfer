"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useApplication, Language } from "@/context/application-context";
import { Search, Check } from "lucide-react";

const allLanguages: Language[] = [
  { code: "en", name: "English", flag: "/svgs/flags/usa.svg" },
  { code: "de", name: "Deutsch", flag: "/svgs/flags/germany.svg" },
  { code: "fr", name: "Français", flag: "/svgs/flags/france.svg" },
  { code: "it", name: "Italiano", flag: "/svgs/flags/italy.svg" },
  { code: "es", name: "Español", flag: "/svgs/flags/portugal.svg" },
  { code: "pt", name: "Português", flag: "/svgs/flags/portugal.svg" },
];

export default function LanguageModal() {
  const { language, setLanguage } = useApplication();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLanguages, setFilteredLanguages] =
    useState<Language[]>(allLanguages);

  useEffect(() => {
    setFilteredLanguages(
      allLanguages.filter(
        (l) =>
          l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          l.code.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    );
  }, [searchTerm]);

  const handleLanguageChange = (selectedLanguage: Language) => {
    setLanguage(selectedLanguage);
  };

  return (
    <Dialog>
      <DialogTrigger className="hidden text-base font-semibold md:inline-block">
        <Image src={language.flag} alt="country flag" width={24} height={24} />
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto !p-0"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="!text-start">Language</DialogTitle>
        </DialogHeader>
        <div className="relative w-full p-5">
          <Search className="text-muted-foreground absolute top-8 left-8 h-4 w-4" />
          <input
            type="text"
            placeholder="Search"
            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>
        <div className="w-full p-5 pt-0">
          {filteredLanguages.map((l) => (
            <DialogClose
              key={l.code}
              className="flex-between w-full cursor-pointer rounded-lg p-2"
              onClick={() => handleLanguageChange(l)}
            >
              <div className="flex items-center gap-2">
                <Image
                  src={l.flag}
                  alt={`${l.name} flag`}
                  width={24}
                  height={24}
                />
                <span>{l.name}</span>
              </div>
              {language.code === l.code && <Check className="size-4" />}
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
