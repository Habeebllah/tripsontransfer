"use client";

import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import InputOTPs from "./enter-otp/input-otps";
import ResendCode from "./enter-otp/resend-code";
import { Loader2 } from "lucide-react";
import { OtpVerificationSchemaType } from "./schemas"; // Added schema import
import { useTranslation } from "react-i18next";

type VerifyEmailAddressProps = {
  register: UseFormRegisterReturn<keyof OtpVerificationSchemaType>; // Updated type
  onSubmit: () => void;
  errors: FieldError | undefined;
  email: string;
  phoneNumber: string;
  isSubmitting: boolean;
  resetOtpForm: () => void;
};

export default function VerifyEmailAddress({
  register,
  onSubmit,
  errors,
  email,
  phoneNumber,
  isSubmitting,
  resetOtpForm,
}: VerifyEmailAddressProps) {
  const { t } = useTranslation();

  return (
    <div className="relative z-10 w-full space-y-8">
      <div className="space-y-1">
        <h2 className="text-Grey-900 relative text-2xl font-medium">
          {t("verify_email_title")}
        </h2>
        <p className="text-Grey-500 max-w-[420px] text-sm font-normal md:text-base">
          {t("verify_email_text")}{" "}
          {!email ? t("sign_up_phone_label") : t("sign_up_email_label")},{" "}
          {t("verify_email_text_2")}
        </p>
      </div>
      <form onSubmit={onSubmit} className="relative space-y-2">
        <InputOTPs
          register={register}
          errorMessage={errors}
          onComplete={onSubmit}
          disabled={isSubmitting}
        />
        {isSubmitting && (
          <div className="flex-center w-full">
            <Loader2 className="text-Secondary-900 size-4 animate-spin" />
          </div>
        )}
        <ResendCode
          email={email}
          phoneNumber={phoneNumber}
          resetOtpForm={resetOtpForm}
        />
      </form>
    </div>
  );
}
