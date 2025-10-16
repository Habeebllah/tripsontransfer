"use client";

import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import InputOTPs from "./enter-otp/input-otps";
import ResendCode from "./enter-otp/resend-code";

type VerifyEmailAddressProps = {
  register: UseFormRegisterReturn<string>;
  onSubmit: () => void;
  errors: FieldError | undefined;
  email: string;
  phoneNumber: string;
};

export default function VerifyEmailAddress({
  register,
  onSubmit,
  errors,
  email,
  phoneNumber,
}: VerifyEmailAddressProps) {
  return (
    <div className="relative z-10 w-full space-y-8">
      <div className="space-y-1">
        <h2 className="text-Grey-900 relative text-2xl font-medium">
          OTP Verification
        </h2>
        <p className="text-Grey-500 max-w-[420px] text-sm font-normal md:text-base">
          We’ve sent the code to your {!email ? "Phone number" : "email"},
          please check it and input the code
        </p>
      </div>
      <form onSubmit={onSubmit} className="space-y-2">
        <InputOTPs register={register} errorMessage={errors} />
        <ResendCode email={email} phoneNumber={phoneNumber} />
      </form>
    </div>
  );
}
