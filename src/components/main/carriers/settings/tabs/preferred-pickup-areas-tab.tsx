"use client";

import { Controller } from "react-hook-form";
import SelectField from "@/components/ui/form/select-field";
import { cn } from "@/lib/utils";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { X } from "lucide-react";
import usePerferredArea from "./hooks/use-perferred-area";

export default function PreferredPickupAreasTab() {
  const {
    onSubmit,
    control,
    countryOptions,
    errors,
    selectedCountryIsoCode,
    selectedStates,
    handleRemoveState,
    isSubmitting,
    stateOptions,
  } = usePerferredArea();

  return (
    <div className="col-center gap-5 rounded-lg bg-white p-4 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">
        Preferred Pickup Areas
      </h2>

      <form onSubmit={onSubmit} className="w-full space-y-6">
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
        <Controller
          name="states"
          control={control}
          render={({ field }) => (
            <SelectField
              name="states"
              label="Add States of operation"
              placeholder="Select states"
              options={stateOptions}
              className={cn(
                "bg-Grey-10 border-Grey-100 min-h-12 w-full",
                errors.states && "border-red-500",
              )}
              handleValue={(selected) => {
                if (!field.value?.includes(selected)) {
                  field.onChange([...(field.value || []), selected]);
                }
              }}
              disabled={!selectedCountryIsoCode}
            />
          )}
        />
        <div>
          {selectedStates && selectedStates.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedStates.map((state) => (
                <span
                  key={state}
                  className="bg-Grey-25 border-Grey-50 border text-Grey-900 inline-flex items-center rounded px-3 py-1 text-sm font-normal"
                >
                  {state}
                  <button
                    type="button"
                    className="ml-2"
                    onClick={() => handleRemoveState(state)}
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
