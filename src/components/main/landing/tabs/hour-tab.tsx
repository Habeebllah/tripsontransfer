"use client";

import useHour from "./hooks/use-hour";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { Button } from "@/components/ui/button";
import { Loader2, Minus, Plus } from "lucide-react";
import Image from "next/image";
import BriefCase from "/public/svgs/briefcase.svg";
import User from "/public/svgs/user.svg";
import KidsSeatModal from "./kids-seat-modal";
import { cn } from "@/lib/utils";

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
    vehicleCategory,
    loadingVehicleCategories,
    errorVehicleCategories,
    handleVehicleSelect,
    handleDurationSelect,
    vehicleCategories,
    showEndLocation,
    setShowEndLocation,
    watch,
    from,
    to,
  } = useHour();
  const { errors, isSubmitting } = formState;

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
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
              X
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

        {(from.length > 0 || to.length > 0) && (
          <div className="w-full md:hidden">
            {loadingVehicleCategories ? (
              <div className="flex-center w-full">
                <Loader2 className="text-Secondary-900 size-4 animate-spin" />
              </div>
            ) : errorVehicleCategories ? (
              <span className="text-Red-100 text-sm">
                Error : {errorVehicleCategories}
              </span>
            ) : (
              <div className="flex size-full items-start gap-5 overflow-x-auto whitespace-nowrap md:hidden">
                {vehicleCategories.map((category) => (
                  <div
                    key={category.id}
                    className={cn(
                      "col-start bg-Grey-10 min-w-[120px] cursor-pointer gap-2 rounded-lg border py-2",
                      vehicleCategory.name === category.name
                        ? "border-Primary-800 ring-Primary-800 ring-1"
                        : "border-Grey-10",
                    )}
                    onClick={() => handleVehicleSelect(category)}
                  >
                    <div className="col-center w-full gap-3 px-3">
                      <Image
                        src={`/images/cars/${category.name.toLocaleLowerCase()}.png`}
                        alt={category.name}
                        width={80}
                        height={50}
                        objectFit="contain"
                      />
                      <div className="col-start text-Grey-900 gap-1 text-sm">
                        <p className="font-medium">{category.name}</p>
                        <div className="flex items-center gap-1">
                          <Image src={User} alt="passengers" />
                          <span>x {category.no_of_passengers}</span>
                          <Image src={BriefCase} alt="icon" />
                          <span>x {category.no_of_bags}</span>
                        </div>
                      </div>
                    </div>
                    {vehicleCategory.name === category.name && (
                      <div className="flex-between w-full border-t px-4 pt-1">
                        <p className="text-Grey-400 text-xs font-normal">
                          From
                        </p>
                        <p className="text-Primary-800 text-sm font-semibold">
                          ${category.min_estimated_price_per_km}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(from.length > 0 || to.length > 0) && (
          <div className="hidden w-full md:block">
            {loadingVehicleCategories ? (
              <div className="flex-center w-full">
                <Loader2 className="text-Secondary-900 size-4 animate-spin" />
              </div>
            ) : errorVehicleCategories ? (
              <span className="text-Red-100 text-sm">
                Error : {errorVehicleCategories}
              </span>
            ) : (
              <div className="hidden grid-cols-2 gap-3 md:grid">
                {vehicleCategories.map((category) => (
                  <div
                    key={category.id}
                    className={cn(
                      "col-start bg-Grey-10 cursor-pointer gap-2 rounded-lg border py-2",
                      vehicleCategory.name === category.name
                        ? "border-Primary-800 ring-Primary-800 ring-1"
                        : "border-Grey-10",
                    )}
                    onClick={() => handleVehicleSelect(category)}
                  >
                    <div className="flex-start w-full gap-3 px-3">
                      <Image
                        src={`/images/cars/${category.name.toLocaleLowerCase()}.png`}
                        alt={category.name}
                        width={80}
                        height={50}
                        objectFit="contain"
                      />
                      <div className="col-start text-Grey-900 gap-1 text-sm">
                        <p className="font-medium">{category.name}</p>
                        <div className="flex items-center gap-1">
                          <Image src={User} alt="passengers" />
                          <span>x {category.no_of_passengers}</span>
                          <Image src={BriefCase} alt="icon" />
                          <span>x {category.no_of_passengers}</span>
                        </div>
                      </div>
                    </div>
                    {vehicleCategory.name === category.name && (
                      <div className="flex-between w-full border-t px-4 pt-1">
                        <p className="text-Grey-400 text-xs font-normal">
                          From
                        </p>
                        <p className="text-Primary-800 text-sm font-semibold">
                          ${category.min_estimated_price_per_km}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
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
                className={cn(
                  "bg-Secondary-900 hover:bg-Secondary-800 px-3 py-1! text-xs text-white hover:text-white md:mr-3",
                )}
                onClick={() => {
                  const now = new Date();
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
          onTimeChange={(time) => setValue("rideEndsTime", time)}
          errorMessage={errors.rideEndsDate || errors.rideEndsTime}
          required={false}
        />

        <div className="flex flex-wrap gap-5">
          {[
            { label: "for 30mins", value: 30 },
            { label: "for 1hour", value: 60 },
            { label: "for 2hours", value: 120 },
            { label: "for 3hours", value: 180 },
          ].map((d) => (
            <Button
              key={d.label}
              type="button"
              variant="outline"
              onClick={() => handleDurationSelect(d.value)}
              className="border-Grey-100 bg-Grey-10 text-Grey-900 rounded-full"
            >
              {d.label}
            </Button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="adult" className="text-sm font-medium">
              Adult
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
              Kids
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
            {errors.kids && (
              <p className="text-Red-100 text-xs md:text-sm">
                {errors.kids.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="luggage" className="text-sm font-medium">
              Luggage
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

        <SubmitButton isSubmitting={isSubmitting}>Get Offer</SubmitButton>
      </form>
    </div>
  );
}
