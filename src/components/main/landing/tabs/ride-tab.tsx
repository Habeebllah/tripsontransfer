"use client";

import { useFieldArray } from "react-hook-form";
import useRide from "./hooks/use-ride";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";
import KidsSeatModal from "./kids-seat-modal";
import { cn } from "@/lib/utils";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { useTranslation } from "react-i18next";

export default function RideTab() {
  const { t } = useTranslation();
  const {
    register,
    onSubmit,
    formState,
    control,
    setValue,
    watch,
    handleAdultChange,
    handleLuggageChange,
    totalKidsSeats,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    setIsInstant,
  } = useRide();
  const { errors, isSubmitting } = formState;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "return",
  });

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label={t("ride_from_text")}
          placeholder={t("ride_from_placeholder")}
          name="from"
          register={register("from")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label={t("ride_to_text")}
          placeholder={t("ride_from_placeholder")}
          name="to"
          register={register("to")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.to}
          inputClassName="!pr-0"
        />

        <div className="relative w-full">
          <DateTimePickerField
            name="pickup"
            label={t("ride_pick_up")}
            showRenderLabel={true}
            renderLabel={
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "bg-Secondary-900 hover:bg-Secondary-800 px-3 py-1! text-xs text-white hover:text-white md:mr-3",
                )}
                onClick={() => {
                  const now = new Date();
                  // 👉 Add 15 minutes
                  now.setMinutes(now.getMinutes() + 15);
                  
                  const currentHour = now.getHours();
                  const currentMinute = now.getMinutes();

                  let displayHour = currentHour;
                  let ampm = "AM";
                  if (currentHour >= 12) {
                    ampm = "PM";
                    if (currentHour > 12) {
                      displayHour -= 12;
                    }
                  } else if (currentHour === 0) {
                    displayHour = 12;
                  }

                  const formattedMinute = Math.round(currentMinute / 5) * 5;
                  const formattedTime = `${displayHour.toString().padStart(2, "0")}:${formattedMinute.toString().padStart(2, "0")} ${ampm}`;

                  setIsInstant(true);
                  setValue("pickup", now);
                  setValue("time", formattedTime);
                }}
              >
                {t("ride_instant_text")}
              </Button>
            }
            date={pickupDate ? new Date(pickupDate) : undefined}
            onDateChange={(date) => setValue("pickup", date as Date)}
            time={pickupTime}
            onTimeChange={(time) => setValue("time", time)}
            errorMessage={errors.pickup || errors.time}
            required={false}
          />
        </div>

        {fields.slice(0, 1).map((field, index) => (
          <div
            key={field.id}
            className="flex flex-col items-end justify-end gap-2"
          >
            <div className="w-full">
              <DateTimePickerField
                name={`return.${index}.date`}
                label={t("tab_return")}
                date={watch(`return.${index}.date`)}
                onDateChange={(date) =>
                  setValue(`return.${index}.date`, date as Date)
                }
                time={watch(`return.${index}.time`)}
                onTimeChange={(time) => setValue(`return.${index}.time`, time)}
                errorMessage={
                  errors.return?.[index]?.date || errors.return?.[index]?.time
                }
                required
                className="grow"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => remove(index)}
              className="h-12 w-12 p-0"
            >
              <X className="size-4" />
            </Button>
          </div>
        ))}

        {fields.length === 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => append({ date: undefined, time: "" })}
            className="h-12 w-full border-dashed"
          >
            {t("tab_add_return_text")}
          </Button>
        )}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="adult" className="text-sm font-medium">
              {t("tab_adult_text")}
            </label>
            <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5 py-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleAdultChange(-1)}
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
                disabled={adults === 1}
              >
                <Minus />
              </Button>
              <span className="w-8 text-center">{adults}</span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleAdultChange(1)}
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="kids" className="text-sm font-medium">
              {t("tab_kids_text")}
            </label>
            <KidsSeatModal>
              <Button
                type="button"
                variant="outline"
                className="border-Grey-100 bg-Grey-10 flex h-12 w-full items-center justify-center rounded-lg border px-2.5"
              >
                <span className="text-center">{totalKidsSeats}</span>
              </Button>
            </KidsSeatModal>
          </div>

          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="luggage" className="text-sm font-medium">
              {t("tab_luggage_text")}
            </label>
            <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5 py-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleLuggageChange(-1)}
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
                disabled={luggage === 0}
              >
                <Minus />
              </Button>
              <span className="w-8 text-center">{luggage}</span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleLuggageChange(1)}
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>
        </div>

        <SubmitButton isSubmitting={isSubmitting}>
          {t("get_offer_text")}
        </SubmitButton>
      </form>
    </div>
  );
}
