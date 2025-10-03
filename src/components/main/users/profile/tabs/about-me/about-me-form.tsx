"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import useAboutMe from "../hooks/use-about-me";

export default function AboutMeForm() {
  const { register, onSubmit, formState } = useAboutMe();
  const { errors, isSubmitting, isValid } = formState;

  return (
    <form onSubmit={onSubmit} className="w-full space-y-7 text-sm">
      <InputField
        icon={""}
        label="Name"
        type="text"
        placeholder="Your full name"
        {...register("fullName")}
        errorMessage={errors.fullName}
        inputClassName="!pr-0"
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <InputField
          icon={"/svgs/auth/google.svg"}
          showIcon={true}
          label="Email"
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
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Age</label>
        <div className="flex gap-4">
          <label className="flex flex-1 cursor-pointer items-center space-x-2 rounded-md border p-3">
            <input
              type="radio"
              value="< 21"
              {...register("age")}
              className="form-radio h-4 w-4 text-indigo-600"
            />
            <span>{"< 21"}</span>
          </label>
          <label className="flex flex-1 cursor-pointer items-center space-x-2 rounded-md border p-3">
            <input
              type="radio"
              value="> 20"
              {...register("age")}
              className="form-radio h-4 w-4 text-indigo-600"
            />
            <span>{"> 20"}</span>
          </label>
        </div>
        {errors.age && (
          <p className="mt-1 text-xs text-red-500">{errors.age.message}</p>
        )}
      </div>
      <SubmitButton
        isSubmitting={isSubmitting}
        disabled={!isValid}
        className="!w-fit px-6 !py-3 lg:px-8"
      >
        Save
      </SubmitButton>
    </form>
  );
}
