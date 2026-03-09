"use client";

import Link from "next/link";
import { FieldError, UseFormRegister } from "react-hook-form";
import InputField from "../ui/form/input-field";
import { EmailSignUpSchemaType } from "./schemas"; // Updated import to specific schema
import SubmitButton from "../ui/buttons/submit-button";
import { DialogClose } from "../ui/dialog";

type SignUpEmailProps = {
  register: UseFormRegister<EmailSignUpSchemaType>;
  onSubmit: () => void;
  errors: FieldError | undefined;
  email: string | undefined;
  isSubmitting: boolean;
};

export default function SignUpEmail({
  register,
  onSubmit,
  errors,
  email,
  isSubmitting,
}: SignUpEmailProps) {
  return (
    <div className="col-start gap-5">
      <form onSubmit={onSubmit} className="w-full space-y-5">
        <InputField
          icon={""}
          showIcon={false}
          label={"Email"}
          placeholder={"Your email address"}
          type="email"
          {...register("email")}
          errorMessage={errors}
          required
        />
        <SubmitButton
          disabled={!email}
          isSubmitting={isSubmitting}
          className="w-full"
        >
          Request OTP
        </SubmitButton>
      </form>
      <p className="mx-auto max-w-100 text-center text-sm font-normal md:text-base">
        By registering, you agree to our{" "}
        <DialogClose asChild>
          <Link
            href={"/privacy-policy"}
            className="text-Aqua-300 font-semibold"
          >
            Privacy Policy
          </Link>
        </DialogClose>
        , as well as the{" "}
        <DialogClose asChild>
          <Link
            href={"/terms-&-conditions"}
            className="text-Aqua-300 font-semibold"
          >
            Terms & Conditions
          </Link>
        </DialogClose>
      </p>
    </div>
  );
}
