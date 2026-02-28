"use client";

import useHour from "./hooks/use-hour";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";
import KidsSeatModal from "./kids-seat-modal";

export default function HourTab() {
  const {
    register,
    onSubmit,
    formState,
    setValue,
    handleAdultChange,
    handleLuggageChange,
    totalKidsSeats,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    handleDurationSelect,
    showEndLocation,
    setShowEndLocation,
    watch,
    setIsInstant,
  } = useHour();
  const { errors, isSubmitting } = formState;

  const durations = [
    { label: "for 1hour", value: 60 },
    { label: "for 2hours", value: 120 },
    { label: "for 3hours", value: 180 },
    { label: "for 4hours", value: 240 },
    { label: "for 5hours", value: 300 },
  ];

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
        {showEndLocation && (
          <div className="flex w-full flex-col items-end justify-end gap-2">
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
              className="w-full"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowEndLocation(false)}
              className="h-12 w-12 p-0"
            >
              <X className="size-4" />
            </Button>
          </div>
        )}

        {!showEndLocation && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowEndLocation(true)}
            className="h-12 w-full border-dashed"
          >
            End at another location
          </Button>
        )}

        <div className="relative w-full">
          <DateTimePickerField
            name="pickup"
            label="When to pick up"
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
                Instant Ride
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

        <DateTimePickerField
          name="rideEndsDate"
          label="Ride ends"
          date={rideEndsDate ? new Date(rideEndsDate) : undefined}
          onDateChange={(date) => setValue("rideEndsDate", date as Date)}
          time={rideEndsTime}
          onTimeChange={(time) => setValue("time", time)}
          errorMessage={errors.rideEndsDate || errors.rideEndsTime}
          required={false}
        />

        <div className="grid grid-cols-4 gap-3">
          {durations.map((d) => (
            <Button
              key={d.label}
              type="button"
              variant="outline"
              onClick={() => handleDurationSelect(d.value)}
              className="border-Grey-100 bg-Grey-10 text-Grey-900 rounded-full text-xs! md:text-sm"
            >
              {d.label}
            </Button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-y-1.5">
            <label className="text-sm font-medium">Adult</label>
            <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5 py-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleAdultChange(-1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
                disabled={adults === 1}
              >
                <Minus />
              </Button>
              <span className="w-8 text-center">{adults}</span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleAdultChange(1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-y-1.5">
            <label className="text-sm font-medium">Kids</label>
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
            <label className="text-sm font-medium">Luggage</label>
            <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5 py-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleLuggageChange(-1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
                disabled={luggage === 0}
              >
                <Minus />
              </Button>
              <span className="w-8 text-center">{luggage}</span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleLuggageChange(1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Get Offers</SubmitButton>
      </form>
    </div>
  );
}
