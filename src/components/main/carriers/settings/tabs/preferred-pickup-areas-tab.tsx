"use client";

import { Controller } from "react-hook-form";
import SelectField from "@/components/ui/form/select-field";
import { cn } from "@/lib/utils";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { X } from "lucide-react";
import usePreferredArea from "./hooks/use-perferred-area";

export default function PreferredPickupAreasTab() {
  const {
    onSubmit,
    control,
    countryOptions,
    stateOptions,
    cityOptions,
    errors,
    selectedCities,
    selectedState,
    selectedCountry,
    handleRemoveCity,
    isSubmitting,
  } = usePreferredArea();

  return (
    <div className="col-center gap-5 rounded-lg bg-white p-4 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">
        Preferred Pickup Areas
      </h2>

      <form onSubmit={onSubmit} className="w-full space-y-6">
        {/* COUNTRY */}
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <SelectField
              {...field}
              label="Country of operation"
              placeholder="Select country"
              options={countryOptions}
              className={cn(
                "bg-Grey-10 border-Grey-100 min-h-12 w-full",
                errors.country && "border-red-500",
              )}
              handleValue={field.onChange}
            />
          )}
        />

        {/* STATE */}
        <Controller
          name="state"
          control={control}
          render={({ field }) => (
            <SelectField
              {...field}
              label="State of operation"
              placeholder="Select state"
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
          name="cities"
          control={control}
          render={({ field }) => (
            <SelectField
              name="cities"
              label="Add Cities of operation"
              placeholder="Select city"
              options={cityOptions}
              disabled={!selectedState}
              className={cn(
                "bg-Grey-10 border-Grey-100 min-h-12 w-full",
                errors.cities && "border-red-500",
              )}
              handleValue={(selected) => {
                if (!field.value?.includes(selected)) {
                  field.onChange([...(field.value || []), selected]);
                }
              }}
            />
          )}
        />

        {/* SELECTED CITIES LIST */}
        <div>
          {selectedCities && selectedCities.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedCities.map((city) => (
                <span
                  key={city}
                  className="bg-Grey-25 border-Grey-50 text-Grey-900 inline-flex items-center rounded border px-3 py-1 text-sm font-normal"
                >
                  {city}
                  <button
                    type="button"
                    className="ml-2"
                    onClick={() => handleRemoveCity(city)}
                  >
                    <X />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <SubmitButton
          isSubmitting={isSubmitting}
          className="bg-Grey-900! hover:bg-Grey-90! w-full"
        >
          Save And Continue
        </SubmitButton>
      </form>
    </div>
  );
}
