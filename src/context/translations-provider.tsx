"use client";

import { I18nextProvider } from "react-i18next";
import { createInstance, Resource } from "i18next";
import type { i18n as I18nInstanceType } from "i18next";
import { ReactNode, useEffect, useState } from "react";
import initTranslations from "@/app/i18n";

interface TranslationsProviderProps {
  children: ReactNode;
  locale: string;
  namespaces: string[];
  resources?: Resource;
}

export default function TranslationsProvider({
  children,
  locale,
  namespaces,
  resources,
}: TranslationsProviderProps) {
  const [i18n, setI18n] = useState<I18nInstanceType | null>(null);

  useEffect(() => {
    const init = async () => {
      const newInstance = createInstance();
      await initTranslations(locale, namespaces, newInstance, resources);
      setI18n(newInstance);
    };

    init();
  }, [locale, namespaces, resources]);

  if (!i18n) {
    return null;
  }

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
