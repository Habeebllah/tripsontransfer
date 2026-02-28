"use client";

import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import InputOTPs from "./enter-otp/input-otps";
import ResendCode from "./enter-otp/resend-code";
import { Loader2 } from "lucide-react";
import { OtpVerificationSchemaType } from "./schemas"; // Added schema import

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
  return (
    <div className="relative z-10 w-full space-y-8">
      <div className="space-y-1">
        <h2 className="text-Grey-900 relative text-2xl font-medium">
          OTP Verification
        </h2>
        <p className="text-Grey-500 max-w-105 text-sm font-normal md:text-base">
          We’ve sent the code to your {!email ? "Phone Number" : "Email"},
          please check it and input the code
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
