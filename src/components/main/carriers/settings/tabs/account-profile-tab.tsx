"use client";

import GetUserName from "@/components/main/header/get-user-name";
import VerifyPhoneNumber from "@/components/main/users/profile/tabs/account-info/actions/verify-phone-number";
import useAccountInfo from "@/components/main/users/profile/tabs/hooks/use-account-info";
import BaseButton from "@/components/ui/buttons/base-button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import InputField from "@/components/ui/form/input-field";
import { useAuthentication } from "@/context/authenticaion-context";
import Image from "next/image";
import { useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { PhoneInput } from "react-international-phone";

export default function AccountProfileTab() {
  const { user } = useAuthentication();
  const { register, onSubmit, formState, control, setValue, watch } =
    useAccountInfo({
      user,
    });
  const { errors, isSubmitting } = formState;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(
    user?.profile_picture || null,
  );

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedImage(URL.createObjectURL(file));
      setValue("profile_picture", file, { shouldValidate: true });
    } else {
      setSelectedImage(user?.profile_picture || null);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <form
      onSubmit={onSubmit}
      encType="multipart/form-data"
      className="w-full space-y-7 p-4 text-sm"
    >
      <div className="flex flex-col justify-start gap-4 md:flex-row md:items-center">
        <div className="relative">
          {selectedImage ? (
            <Image
              src={selectedImage}
              alt="Profile"
              width={128}
              height={128}
              className="bg-Secondary-200! size-32 rounded-full object-cover"
            />
          ) : (
            <GetUserName
              fullName={user?.fullname || ""}
              className="bg-Secondary-200! size-32 text-2xl"
            />
          )}
          <input
            type="file"
            accept="image/jpg, image/jpeg, image/png"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        <div className="col-start gap-2">
          <BaseButton
            type="button"
            className="bg-Grey-75! text-Grey-900! px-4 py-2! text-sm! md:w-fit!"
            onClick={handleButtonClick}
          >
            Upload Profile Digital Photo
          </BaseButton>
          <p className="text-Grey-300 text-xs font-normal">
            (100X100) JPG, PNG. 1MB Max.
          </p>
        </div>
      </div>
      <InputField
        icon={""}
        label="Full name"
        type="text"
        placeholder="Your full name"
        {...register("fullName")}
        errorMessage={errors.fullName}
        inputClassName="!pr-0"
        disabled={!!user?.fullname}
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
        <div className="border-Grey-100 bg-Grey-10 has-[input:focus]:border-Primary-500 relative flex w-full items-center rounded-lg">
          <VerifyPhoneNumber
            isVerified={user ? user.phoneverification : false}
            phone={user ? user.phone : ""}
          />
          <Controller
            name="phone"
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
                disabled={!!user?.phone}
              />
            )}
          />
        </div>
      </div>
      <AutocompleteInputField
        icon={"/svgs/location.svg"}
        label={"Residential Address"}
        placeholder={"search address"}
        name="residentialAddress"
        register={register("residentialAddress")}
        setValue={setValue}
        watch={watch}
        errorMessage={errors.residentialAddress}
        inputClassName="!pr-0"
        className="w-full"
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
