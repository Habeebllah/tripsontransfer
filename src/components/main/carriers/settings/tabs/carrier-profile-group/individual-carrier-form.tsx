import React from "react";
import SelectField from "@/components/ui/form/select-field";
import { useIndividualCarrierForm } from "./hooks/use-individual-carrier-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { cn } from "@/lib/utils";
import { PhoneInput } from "react-international-phone";

interface IndividualCarrierFormProps {
  profile: IndividualCarrierData | null;
}

const IndividualCarrierForm: React.FC<IndividualCarrierFormProps> = ({
  profile,
}) => {
  const {
    control,
    onSubmit,
    isSubmitting,
    register,
    errors,
    setValue,
    watch,
    countryOptions,
    stateOptions,
    cityOptions,
    selectedCountry,
    selectedState,
  } = useIndividualCarrierForm(profile);

  const languageOptions = Object.entries(languageData).map(([code, name]) => ({
    name: name,
    value: code,
  }));

  return (
    <form onSubmit={onSubmit} className="col-start w-full gap-6">
      <Controller
        name="country"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Country/Region of residence"
            placeholder="Select country"
            options={countryOptions}
            handleValue={field.onChange}
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
          />
        )}
      />
      <Controller
        name="state"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="State/Province of residence"
            placeholder="Select state/province"
            options={stateOptions}
            disabled={!selectedCountry}
            className={cn(
              "bg-Grey-10 border-Grey-100 min-h-12 w-full",
              errors.state && "border-red-500",
            )}
            handleValue={field.onChange}
          />
        )}
      />

      {/* CITY */}
      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <SelectField
            name={"city"}
            label="City of residence "
            placeholder="Select city"
            options={cityOptions}
            disabled={!selectedState}
            className={cn(
              "bg-Grey-10 border-Grey-100 min-h-12 w-full",
              errors.city && "border-red-500",
            )}
            handleValue={field.onChange}
          />
        )}
      />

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
        label="Email address"
        placeholder="Your email address"
        type="email"
        {...register("email")}
        errorMessage={errors.email}
        readOnly
        inputClassName="!pr-0"
        className="w-full"
      />

      <div className="col-start w-full gap-2">
        <label className="text-Grey-900 text-sm font-medium">
          Phone Number
        </label>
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
            />
          )}
        />
      </div>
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
            label="Language you speak and understand (For Individuals)."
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
