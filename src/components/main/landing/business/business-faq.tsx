"use client";
import { useTranslation } from "react-i18next";
import Faq from "../faq";
import { getI18nData } from "@/helpers/i18n-helper";
import { BusinessSchema } from "@/types/translation";

export default function BusinessFaq() {
  const { t } = useTranslation();
  const td = getI18nData<BusinessSchema>(t, "business", "b_0.s");

  const faqQuestions = [
    {
      title: td ? td.q_01 : "",
      content: td ? td.a_01 : "",
    },
    {
      title: td ? td.q_02 : "",
      content: td ? td.a_02 : "",
    },
    {
      title: td ? td.q_03 : "",
      content: td ? td.a_03 : "",
    },
  ];

  return <Faq data={faqQuestions} />;
}
