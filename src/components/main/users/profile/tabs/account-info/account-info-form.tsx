"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import useAccountInfo from "../hooks/use-account-info";
import GetUserName from "@/components/main/header/get-user-name";
import BaseButton from "@/components/ui/buttons/base-button";
import { Controller } from "react-hook-form";
import { PhoneInput } from "react-international-phone";

export default function AccountInfoForm() {
  const { register, onSubmit, formState, control } = useAccountInfo();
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
          className="bg-Grey-75! text-Grey-900! px-4 py-2! md:w-fit! text-sm!"
        >
          Upload profile picture
        </BaseButton>
        <p className="text-Grey-300 text-xs font-normal">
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

      <div className="col-start gap-2">
        <label className="text-Grey-900 text-sm font-medium">
          Phone Number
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
