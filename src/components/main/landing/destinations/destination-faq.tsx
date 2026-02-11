"use client";
import { useTranslation } from "react-i18next";
import Faq from "../faq";
import { getI18nData } from "@/helpers/i18n-helper";
import { CountryOfOperationSchema } from "@/types/translation";

export default function DestinationFaq() {
  const { t } = useTranslation();
  const td = getI18nData<CountryOfOperationSchema>(t, "operation", "des_01.s");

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
    {
      title: td ? td.q_04 : "",
      content: td ? td.a_04 : "",
    },
  ];

  return <Faq data={faqQuestions} />;
}
