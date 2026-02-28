"use client";

import useDelivery from "./hooks/use-delivery";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { Controller } from "react-hook-form";
import SelectField from "@/components/ui/form/select-field";
import { PACKAGE_TYPES_OPTIONS } from "@/mocks/constants";

export default function DeliveryTab() {
  const {
    register,
    onSubmit,
    formState,
    setValue,
    pickupDate,
    pickupTime,
    watch,
    setIsInstant,
    control,
  } = useDelivery();
  const { errors, isSubmitting } = formState;

  return (
    <div className="flex w-full flex-col items-start gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label="From"
          placeholder="Address, airport, hotel"
          name="from"
          register={register("from")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.from}
          inputClassName="!pr-0"
          useCurrentLocation={true}
          currentLocationText="Use Current Location"
        />
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label="To"
          placeholder="Address, airport, hotel"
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
            label="Pick Up"
            showRenderLabel={true}
            renderLabel={
              <Button
                type="button"
                variant="outline"
                className="bg-Secondary-900 hover:bg-Secondary-800 px-3 py-1! text-xs text-white hover:text-white md:mr-3"
                onClick={() => {
                  const now = new Date();
                  now.setMinutes(now.getMinutes() + 15);
                  const currentHour = now.getHours();
                  const currentMinute = now.getMinutes();
                  let displayHour = currentHour;
                  let ampm = "AM";
                  if (currentHour >= 12) {
                    ampm = "PM";
                    if (currentHour > 12) displayHour -= 12;
                  } else if (currentHour === 0) displayHour = 12;
                  const formattedMinute = Math.round(currentMinute / 5) * 5;
                  const formattedTime = `${displayHour.toString().padStart(2, "0")}:${formattedMinute.toString().padStart(2, "0")} ${ampm}`;
                  setIsInstant(true);
                  setValue("pickup", now);
                  setValue("time", formattedTime);
                }}
              >
                Instant Delivery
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

        <Controller
          name="packageType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Package Type"
              className={cn(
                "text-Grey-900! bg-Grey-10 border-Grey-100 mt-2 min-h-12 w-full rounded-lg border px-4",
                errors.packageType && "border-Red-100",
              )}
              placeholder="Select"
              options={PACKAGE_TYPES_OPTIONS}
              {...field}
              handleValue={field.onChange}
            />
          )}
        />

        <InputField
          icon={"/svgs/chat.svg"}
          showIcon={true}
          label="Comment"
          placeholder="Please specify weight, dimensions and contents of your deliv..."
          type="text"
          {...register("comment")}
          disabled={false}
        />

        <SubmitButton isSubmitting={isSubmitting}>Get Offers</SubmitButton>
      </form>
    </div>
  );
}
