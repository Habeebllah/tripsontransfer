"use client";
import CookieConsent from "react-cookie-consent";
import BaseButton from "../buttons/base-button";
import { useTranslation } from "react-i18next";
import { getI18nData } from "@/helpers/i18n-helper";
import { CookiesInfoSchema } from "@/types/translation";

export default function CookiesWidget() {
  const { t } = useTranslation();
  const data = getI18nData<CookiesInfoSchema>(t, "others", "ci_01.s");

  // You can add logic here to handle acceptance (e.g., enabling analytics)
  const handleAccept = () => {
    // Optional: Perform actions after user accepts, like initializing analytics
    console.log("Cookies accepted!");
  };

  return (
    <CookieConsent
      location="bottom"
      buttonText="Accept"
      //   declineButtonText="Decline"
      cookieName="gettranzport-cookies-consent-policy"
      style={{ background: " #1f0f94", color: "#fff", fontSize: "12px" }}
      buttonStyle={{
        color: "#000",
        backgroundColor: "#fff",
        fontSize: "14px",
      }}
      onAccept={handleAccept}
      expires={150}
    >
      {data?.t}{" "}
      <BaseButton
        href="/cookies-policy"
        className="text-sm font-normal underline"
      >
        {data?.cp_0}
      </BaseButton>
    </CookieConsent>
  );
}
