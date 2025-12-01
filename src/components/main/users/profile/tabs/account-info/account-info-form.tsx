"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import useAccountInfo from "../hooks/use-account-info";
import GetUserName from "@/components/main/header/get-user-name";
import BaseButton from "@/components/ui/buttons/base-button";

export default function AccountInfoForm() {
  const { register, onSubmit, formState } = useAccountInfo();
  const { errors, isSubmitting } = formState;

  return (
    <form onSubmit={onSubmit} className="w-full space-y-7 p-4 text-sm">
      <div className="flex flex-col justify-start gap-4 md:flex-row md:items-center">
        <GetUserName
          fullName="John Doe"
          className="bg-Secondary-200! size-32 text-2xl"
        />
        <BaseButton
          type="button"
          className="bg-Grey-75! text-Grey-900! px-4 py-2! md:w-fit!"
        >
          Upload
        </BaseButton>
        <p className="text-Grey-300 text-sm font-normal">
          (100X100) JPG, GIF or PNG. 1MB Max.
        </p>
      </div>
      <InputField
        icon={""}
        label="Full name"
        type="text"
        placeholder="Your full name"
        {...register("fullName")}
        errorMessage={errors.fullName}
        inputClassName="!pr-0"
      />
      <InputField
        icon={""}
        label="Email address"
        placeholder="Your email address"
        type="email"
        {...register("email")}
        errorMessage={errors.email}
        readOnly
        inputClassName="!pr-0"
      />
      <InputField
        icon={""}
        label="Phone number"
        type="tel"
        placeholder="Input phone number"
        {...register("phoneNumber")}
        errorMessage={errors.phoneNumber}
        inputClassName="!pr-0"
      />
      <div className="flex w-full items-end justify-end">
        <SubmitButton
          isSubmitting={isSubmitting}
          className="w-fit! px-6 py-3! lg:px-8"
        >
          Update Information
        </SubmitButton>
      </div>
    </form>
  );
}
