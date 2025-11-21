import React from "react";
import SelectField from "@/components/ui/form/select-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import { useLegalEntityCarrierForm } from "./hooks/use-legal-entity-carrier-form";

const LegalEntityCarrierForm: React.FC = () => {
  const { control, onSubmit, isSubmitting, register, errors } =
    useLegalEntityCarrierForm();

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
        label="Registration the company or sole proprietor (self-employed)"
        placeholder="Enter your registration number"
        type="text"
        {...register("registrationNumber")}
        errorMessage={errors.registrationNumber}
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
            label="Languages you speak (For Legal Entity)."
            placeholder="Select language"
            options={languageOptions}
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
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
      <SubmitButton disabled={isSubmitting} isSubmitting={isSubmitting}>
        Save
      </SubmitButton>
    </form>
  );
};

export default LegalEntityCarrierForm;
