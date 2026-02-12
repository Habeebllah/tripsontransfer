"use client";

import { getI18nData } from "@/helpers/i18n-helper";
import { RelatedUI } from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function ResourceHeader() {
  const { t } = useTranslation();
  const td = getI18nData<RelatedUI>(t, "related_content", "ui");

  return (
    <div className="col-center gap-2 text-center">
      <h4 className="text-Green-400 text-center text-lg font-bold uppercase md:text-xl">
        {td?.s2.v1}
      </h4>
      <h1 className="text-4xl font-bold md:text-5xl">{td?.s2.v2}</h1>
    </div>
  );
}
