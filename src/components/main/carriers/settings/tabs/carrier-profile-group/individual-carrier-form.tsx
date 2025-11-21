import React from "react";
import SelectField from "@/components/ui/form/select-field";
import { useIndividualCarrierForm } from "./hooks/use-individual-carrier-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";

const IndividualCarrierForm: React.FC = () => {
  const { control, onSubmit, isSubmitting, register, errors } =
    useIndividualCarrierForm();

  const languageOptions = Object.entries(languageData).map(([code, name]) => ({
    name: name,
    value: code,
  }));

  return (
    <form onSubmit={onSubmit} className="col-start w-full gap-6">
      <InputField
        icon={""}
        showIcon={false}
        label="Your full name"
        placeholder="Enter your full name as on your id"
        type="text"
        {...register("fullName")}
        errorMessage={errors.fullName}
        className="w-full"
        required
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Tax identification number"
        placeholder="Enter your tax id number (Optional)"
        type="text"
        {...register("taxIdentificationNumber")}
        errorMessage={errors.taxIdentificationNumber}
        className="w-full"
        required
      />
      <Controller
        name="language"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Languages you speak (For Individuals)."
            placeholder="Select language"
            options={languageOptions}
            className="bg-Grey-10 border-Grey-100 w-full min-h-12"
            handleValue={field.onChange}
          />
        )}
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Registration address of your transport"
        placeholder="9004 The Woodlands, South Janisworth..."
        type="text"
        {...register("registrationAddress")}
        errorMessage={errors.registrationAddress}
        className="w-full"
        required
      />
      <SubmitButton
        className="!bg-Grey-900 hover:!bg-Grey-90 w-full"
        disabled={isSubmitting}
        isSubmitting={isSubmitting}
      >
        Save
      </SubmitButton>
    </form>
  );
};

export default IndividualCarrierForm;
