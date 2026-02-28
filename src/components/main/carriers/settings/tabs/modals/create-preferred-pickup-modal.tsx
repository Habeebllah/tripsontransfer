"use client";
import BaseButton from "@/components/ui/buttons/base-button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import usePreferredArea from "../hooks/use-perferred-area";
import SelectField from "@/components/ui/form/select-field";
import { X } from "lucide-react";
import { Controller } from "react-hook-form";
import { cn } from "@/lib/utils";

export default function CreatePreferredPickupModal() {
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
    openModal,
    setOpenModal,
  } = usePreferredArea();

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger asChild>
        <BaseButton className="bg-Grey-900! hover:bg-Grey-90! w-full">
          Add New
        </BaseButton>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-lg font-semibold sm:text-xl md:text-2xl">
            Add Preferred Operating Countries & Provinces/States:
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="w-full space-y-6 px-5 pt-2 pb-8">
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
            name="state"
            control={control}
            render={({ field }) => (
              <SelectField
                {...field}
                label="Preferred Provinces/States of Operation"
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

          {/* <Controller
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
          </div> */}

          <SubmitButton
            isSubmitting={isSubmitting}
            className="bg-Grey-900! hover:bg-Grey-90! w-full"
          >
            Save And Continue
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
