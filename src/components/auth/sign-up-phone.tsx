"use client";

import Link from "next/link";
import {
  Control,
  Controller,
  FieldError,
  UseFormRegister,
} from "react-hook-form";
import { PhoneSignUpSchemaType } from "./schemas";
import SubmitButton from "../ui/buttons/submit-button";
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { DialogClose } from "../ui/dialog";

type SignUpPhoneProps = {
  register: UseFormRegister<PhoneSignUpSchemaType>;
  onSubmit: () => void;
  errors: FieldError | undefined;
  phoneNumber: string | undefined;
  control: Control<PhoneSignUpSchemaType>;
  isSubmitting: boolean;
};

export default function SignUpPhone({
  onSubmit,
  phoneNumber,
  control,
  isSubmitting,
}: SignUpPhoneProps) {
  return (
    <div className="col-start gap-5">
      <form onSubmit={onSubmit} className="w-full space-y-5">
        <div className="col-start gap-2">
          <label className="text-Grey-900 text-sm font-medium">
            Phone Number
          </label>
          <div className="border-Grey-100 bg-Grey-10 has-[input:focus]:border-Primary-500 flex w-full items-center rounded-lg overflow-hidden!">
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  defaultCountry="ua"
                  value={field.value}
                  countrySelectorStyleProps={{
                    className:"h-12!",
                    buttonClassName:"h-full!"
                  }}
                  onChange={field.onChange}
                  className="w-full!"
                  inputClassName="h-12! grow"
                />
              )}
            />
          </div>
        </div>

        <SubmitButton
          disabled={!phoneNumber}
          isSubmitting={isSubmitting}
          className="w-full"
        >
          Request OTP
        </SubmitButton>
      </form>
      <p className="mx-auto max-w-[400px] text-center text-sm font-normal md:text-base">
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
            href={"/service-agreement"}
            className="text-Aqua-300 font-semibold"
          >
            Service Agreement
          </Link>
        </DialogClose>
      </p>
    </div>
  );
}
