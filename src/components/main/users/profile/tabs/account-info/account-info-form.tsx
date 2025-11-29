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
    <form onSubmit={onSubmit} className="w-full space-y-7 text-sm p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-start gap-4">
        <GetUserName fullName="John Doe" className="size-32 bg-Secondary-200! text-2xl" />
        <BaseButton type="button" className="md:w-fit! bg-Grey-75! px-4 text-Grey-900! py-2!">Upload</BaseButton>
        <p className="text-sm font-normal text-Grey-300">(100X100) JPG, GIF or PNG. 1MB Max.</p>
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
