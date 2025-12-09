import React from "react";
import SelectField from "@/components/ui/form/select-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import { useLegalEntityCarrierForm } from "./hooks/use-legal-entity-carrier-form";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";

const LegalEntityCarrierForm: React.FC = () => {
  const { control, onSubmit, isSubmitting, register, errors, setValue, watch } =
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
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Registration number of company's business"
        placeholder="Enter your registration number"
        type="text"
        {...register("registrationNumber")}
        errorMessage={errors.registrationNumber}
        className="w-full"
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Tax identification number of company"
        placeholder="Enter your tax id number (Optional)"
        type="text"
        {...register("taxIdentificationNumber")}
        errorMessage={errors.taxIdentificationNumber}
        className="w-full"
      />
      <Controller
        name="language"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Languages you speak & understan"
            placeholder="Select language"
            options={languageOptions}
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
            handleValue={field.onChange}
          />
        )}
      />
      <AutocompleteInputField
        icon={"/svgs/location.svg"}
        label={"Your company's residential address"}
        placeholder={"search address"}
        name="residentialAddress"
        register={register("residentialAddress")}
        setValue={setValue}
        watch={watch}
        errorMessage={errors.residentialAddress}
        inputClassName="!pr-0"
        className="w-full"
      />
      <SubmitButton disabled={isSubmitting} isSubmitting={isSubmitting}>
        Save
      </SubmitButton>
    </form>
  );
};

export default LegalEntityCarrierForm;
