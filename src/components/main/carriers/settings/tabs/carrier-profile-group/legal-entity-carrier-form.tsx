import React, { useState } from "react";
import SelectField from "@/components/ui/form/select-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import languageData from "@/utils/languages.json";
import { Controller } from "react-hook-form";
import { useLegalEntityCarrierForm } from "./hooks/use-legal-entity-carrier-form";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { cn } from "@/lib/utils";
import { PhoneInput } from "react-international-phone";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

interface LegalEntityCarrierFormProps {
  profile: LegalCarrierData | null;
}

const LegalEntityCarrierForm: React.FC<LegalEntityCarrierFormProps> = ({
  profile,
}) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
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
            disabled={!!profile?.country}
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
            disabled={!selectedCountry || !!profile?.state}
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
            {...field}
            label="City of residence"
            placeholder="Select city"
            options={cityOptions}
            disabled={!selectedState || !!profile?.city}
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
        disabled={!!profile?.account_handler_fullname}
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
              disabled={!!profile?.phone}
            />
          )}
        />
      </div>
      <Controller
        name="language"
        control={control}
        render={({ field }) => {
          const selectedLanguages = field.value as string[];

          const filteredLanguages = languageOptions.filter((lang) =>
            lang.name.toLowerCase().includes(search.toLowerCase()),
          );

          return (
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  disabled={!!profile?.languages}
                  className="bg-Grey-10! border-Grey-100! flex-between min-h-12 w-full rounded-lg border px-5 text-left"
                >
                  <span>
                    {selectedLanguages.length > 0
                      ? `${selectedLanguages.length} language(s) selected`
                      : "Select languages"}
                  </span>
                  <ChevronDown />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Select languages you speak</DialogTitle>
                </DialogHeader>
                <div className="relative w-full p-5">
                  <Search className="text-muted-foreground absolute top-8 left-8 h-4 w-4" />
                  <input
                    type="text"
                    placeholder={t("header_language_search")}
                    className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    value={search}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setSearch(e.target.value)
                    }
                  />
                </div>
                <div className="flex max-h-80 flex-col gap-2 overflow-y-auto">
                  {filteredLanguages.length > 0 ? (
                    filteredLanguages.map((lang) => (
                      <label
                        key={lang.value}
                        className="flex cursor-pointer items-center gap-2"
                      >
                        <Checkbox
                          checked={selectedLanguages.includes(lang.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              field.onChange([
                                ...selectedLanguages,
                                lang.value,
                              ]);
                            } else {
                              field.onChange(
                                selectedLanguages.filter(
                                  (v) => v !== lang.value,
                                ),
                              );
                            }
                          }}
                        />
                        <span>{lang.name}</span>
                      </label>
                    ))
                  ) : (
                    <p className="text-Grey-500 text-sm">No languages found</p>
                  )}
                </div>

                <DialogFooter>
                  <DialogClose
                    type="button"
                    className="bg-Grey-900 rounded-xl px-6 py-2 text-white"
                  >
                    Done
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );
        }}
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
        disabled={!!profile?.company_name}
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
        disabled={!!profile?.company_registration_number}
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
        disabled={!!profile?.company_tax_number}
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
