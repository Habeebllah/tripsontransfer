import React from "react";
import SelectField from "@/components/ui/form/select-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import { useLegalEntityCarrierForm } from "./hooks/use-legal-entity-carrier-form";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { cn } from "@/lib/utils";
import { PhoneInput } from "react-international-phone";

interface LegalEntityCarrierFormProps {
  profile: LegalCarrierData | null;
}

const LegalEntityCarrierForm: React.FC<LegalEntityCarrierFormProps> = ({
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
  } = useLegalEntityCarrierForm(profile);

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

      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <SelectField
            name={"city"}
            label="City of residence"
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
        label="Account handler's full name"
        placeholder="Enter full name as on your id"
        type="text"
        {...register("fullName")}
        errorMessage={errors.fullName}
        className="w-full"
      />
      <InputField
        icon={""}
        label="Account handler's email address"
        placeholder="Enter email address"
        type="email"
        {...register("email")}
        errorMessage={errors.email}
        readOnly
        inputClassName="!pr-0"
        className="w-full"
      />

      <div className="col-start w-full gap-2">
        <label className="text-Grey-900 text-sm font-medium">
          Account handler&apos;s Phone Number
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
      <Controller
        name="language"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Language you speak & understand"
            placeholder="Select language"
            options={languageOptions}
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
            handleValue={field.onChange}
          />
        )}
      />
      <AutocompleteInputField
        icon={"/svgs/location.svg"}
        label={"Account handler's residential address"}
        placeholder={"search address"}
        name="residentialAddress"
        register={register("residentialAddress")}
        setValue={setValue}
        watch={watch}
        errorMessage={errors.residentialAddress}
        inputClassName="!pr-0"
        className="w-full"
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Company's name"
        placeholder="Enter your company's name"
        type="text"
        {...register("companyName")}
        errorMessage={errors.companyName}
        className="w-full"
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Company's business registration number"
        placeholder="Enter your business registration number"
        type="text"
        {...register("registrationNumber")}
        errorMessage={errors.registrationNumber}
        className="w-full"
      />

      <InputField
        icon={""}
        showIcon={false}
        label="Company's Tax identification number"
        placeholder="Enter your tax id number (Optional)"
        type="text"
        {...register("taxIdentificationNumber")}
        errorMessage={errors.taxIdentificationNumber}
        className="w-full"
      />
      <AutocompleteInputField
        icon={"/svgs/location.svg"}
        label={"Company's business address"}
        placeholder={"search address"}
        name="companyResidentialAddress"
        register={register("companyResidentialAddress")}
        setValue={setValue}
        watch={watch}
        errorMessage={errors.companyResidentialAddress}
        inputClassName="!pr-0"
        className="w-full"
      />
      <SubmitButton
        disabled={isSubmitting}
        isSubmitting={isSubmitting}
        className="bg-Grey-900! hover:bg-Grey-90! w-full"
      >
        Save
      </SubmitButton>
    </form>
  );
};

export default LegalEntityCarrierForm;
