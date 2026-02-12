"use client";

import { useTranslation } from "react-i18next";
import ContactUsForm from "./contact-us-form";
import { getI18nData } from "@/helpers/i18n-helper";
import { SupportSection } from "@/types/translation";

export default function RightCard() {
  const { t } = useTranslation();
  const td = getI18nData<SupportSection>(t, "support", "support_0.s");

  if (!td) return null;

  return (
    <div className="border-Grey-50 w-full rounded-xl border px-4 py-6 md:px-6 md:py-10 lg:px-10">
      <h3 className="pb-2 text-xl font-bold">{td.form.t}</h3>
      <p className="pb-4 text-sm font-normal">{td.form.d}</p>
      <ContactUsForm ftd={td.form} />
    </div>
  );
}
