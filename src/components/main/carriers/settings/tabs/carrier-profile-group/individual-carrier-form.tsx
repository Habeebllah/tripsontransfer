import React from "react";
import SelectField from "@/components/ui/form/select-field";
import { useIndividualCarrierForm } from "./hooks/use-individual-carrier-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";

const IndividualCarrierForm: React.FC = () => {
  const { control, onSubmit, isSubmitting, register, errors, setValue, watch } =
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
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
            handleValue={field.onChange}
          />
        )}
      />

      <AutocompleteInputField
        icon={"/svgs/location.svg"}
        label={"Residence Address"}
        placeholder={"search address"}
        name="residentialAddress"
        register={register("residentialAddress")}
        setValue={setValue}
        watch={watch}
        errorMessage={errors.residentialAddress}
        inputClassName="!pr-0"
        className="w-full"
      />
      <SubmitButton
        className="bg-Grey-900! hover:bg-Grey-90! w-full"
        disabled={isSubmitting}
        isSubmitting={isSubmitting}
      >
        Save
      </SubmitButton>
    </form>
  );
};

export default IndividualCarrierForm;
