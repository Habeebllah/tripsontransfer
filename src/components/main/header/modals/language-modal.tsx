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
import { Search, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRouter, usePathname } from "next/navigation";
import i18nConfig from "@/i18nConfig";
import languagesData from "@/utils/languages.json";
import languageToCountryCodeMap from "@/utils/language-country-map";

interface Language {
  code: string;
  name: string;
}

const allLanguages: Language[] = Object.entries(languagesData).map(
  ([code, name]) => ({
    code,
    name,
  }),
);

export default function LanguageModal() {
  const { i18n, t } = useTranslation();
  const currentLocale = i18n.language;
  const router = useRouter();
  const currentPathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");
  const initialLanguagesToShow = 10;
  const [filteredLanguages, setFilteredLanguages] = useState<Language[]>(
    allLanguages.slice(0, initialLanguagesToShow),
  );

  useEffect(() => {
    if (searchTerm) {
      setFilteredLanguages(
        allLanguages.filter(
          (l) =>
            l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            l.code.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
      );
    } else {
      setFilteredLanguages(allLanguages.slice(0, initialLanguagesToShow));
    }
  }, [searchTerm]);

  const handleChange = (newLocale: string) => {
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "; expires=" + date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    if (
      currentLocale === i18nConfig.defaultLocale &&
      !i18nConfig.prefixDefault
    ) {
      router.push("/" + newLocale + currentPathname);
    } else {
      router.push(
        currentPathname.replace(`/${currentLocale}`, `/${newLocale}`),
      );
    }

    router.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger className="inline-block text-base font-semibold">
        {currentLocale && (
          <Image
            src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
              languageToCountryCodeMap[currentLocale] ||
              currentLocale.toUpperCase()
            }.svg`}
            alt={`${currentLocale} flag`}
            width={24}
            height={24}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
        {!currentLocale && (
          <span className="text-primary">{currentLocale.toUpperCase()}</span>
        )}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">
            {t("header_language_title")}
          </DialogTitle>
        </DialogHeader>
        <div className="relative w-full p-5">
          <Search className="text-muted-foreground absolute top-8 left-8 h-4 w-4" />
          <input
            type="text"
            placeholder={t("header_language_search")}
            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>
        <div className="w-full p-5 pt-0">
          {filteredLanguages.length === 0
            ? t("header_language_no_results")
            : filteredLanguages.map((l) => (
                <DialogClose
                  key={l.code}
                  className="flex-between w-full cursor-pointer rounded-lg p-2"
                  onClick={() => handleChange(l.code)}
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
                        languageToCountryCodeMap[l.code] || l.code.toUpperCase()
                      }.svg`}
                      alt={`${l.name} flag`}
                      width={24}
                      height={24}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const parentDiv = e.currentTarget
                          .parentNode as HTMLElement;
                        const textSpan = document.createElement("span");
                        textSpan.innerText = l.name;
                        textSpan.style.color = "hsl(var(--primary))";
                        parentDiv.insertBefore(
                          textSpan,
                          e.currentTarget.nextSibling,
                        );
                      }}
                    />
                    <span>{l.name}</span>
                  </div>
                  {currentLocale === l.code && <Check className="size-4" />}
                </DialogClose>
              ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
