"use client";

import Link from "next/link";
import { FieldError, UseFormRegister } from "react-hook-form";
import InputField from "../ui/form/input-field";
import { EmailSignUpSchemaType } from "./schemas"; // Updated import to specific schema
import SubmitButton from "../ui/buttons/submit-button";
import { DialogClose } from "../ui/dialog";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

  return (
    <div className="col-start gap-5">
      <form onSubmit={onSubmit} className="w-full space-y-5">
        <InputField
          icon={""}
          showIcon={false}
          label={t("sign_up_email_label")}
          placeholder={t("sign_up_email_placeholder")}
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
