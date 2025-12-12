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
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { DialogClose } from "../ui/dialog";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

  return (
    <div className="col-start gap-5">
      <form onSubmit={onSubmit} className="w-full space-y-5">
        <div className="col-start gap-2">
          <label className="text-Grey-900 text-sm font-medium">
            {t("sign_up_phone_label")}
          </label>
          <div className="border-Grey-100 bg-Grey-10 has-[input:focus]:border-Primary-500 flex w-full items-center rounded-lg">
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  defaultCountry="ua"
                  value={field.value}
                  countrySelectorStyleProps={{
                    className: "h-12!",
                    buttonClassName: "h-full!",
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
          {t("sign_up_email_button")}
        </SubmitButton>
      </form>
      <p className="mx-auto max-w-[400px] text-center text-sm font-normal md:text-base">
        {t("sign_up_email_text")}{" "}
        <DialogClose asChild>
          <Link
            href={"/privacy-policy"}
            className="text-Aqua-300 font-semibold"
          >
            {t("link_privacy_policy")}
          </Link>
        </DialogClose>
        , {t("sign_up_email_text_2")}{" "}
        <DialogClose asChild>
          <Link
            href={"/service-agreement"}
            className="text-Aqua-300 font-semibold"
          >
            {t("link_service_agreement")}
          </Link>
        </DialogClose>
      </p>
    </div>
  );
}
