"use client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getI18nData } from "@/helpers/i18n-helper";
import { CostructionInfoSchema } from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function SiteUnderConstructionInfo() {
  const { t } = useTranslation();
  const data = getI18nData<CostructionInfoSchema>(t, "others", "c_01n.s");

  return (
    <Alert variant="info" className="border-none">
      <AlertDescription>{data?.t}</AlertDescription>
    </Alert>
  );
}
