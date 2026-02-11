"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import { getI18nData } from "@/helpers/i18n-helper";
import { CookiesInfoSchema } from "@/types/translation";
import { useTranslation } from "react-i18next";

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      [key: string]: unknown;
    };
    Tawk_LoadStart?: Date;
  }
}

export default function TawkToWidget() {
  const { t } = useTranslation();
  const data = getI18nData<CookiesInfoSchema>(t, "others", "ci_01.s");

  const handleOpenChat = () => {
    // If Tawk.to is already loaded, just maximize the window
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.maximize();
      return;
    }

    // Initialize Tawk.to globals
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    // Create and inject the script
    const s1 = document.createElement("script");
    const s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = "https://embed.tawk.to/6944920dea27d7197b099079/1je43c0sk";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    if (s0 && s0.parentNode) {
      s0.parentNode.insertBefore(s1, s0);
    } else {
      document.head.appendChild(s1);
    }
  };

  return (
    <BaseButton
      className="bg-Secondary-900! mt-1 w-full font-semibold! text-white!"
      onClick={handleOpenChat}
    >
      {data?.ct_1}
    </BaseButton>
  );
}
