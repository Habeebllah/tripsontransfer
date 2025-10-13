"use client";

import { useFieldArray } from "react-hook-form";
import useHour from "./hooks/use-hour";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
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
    rideEndsDate,
    rideEndsTime,
    duration,
  } = useHour();
  const { errors, isSubmitting } = formState;

  const vehicleCategories = [
    {
      name: "Economy",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 12,
      image: "/images/cars/car1.png",
    },
    {
      name: "VIP",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 24,
      image: "/images/cars/car2.png",
    },
    {
      name: "Comfort",
      passengers: 4,
      luggageCapacity: 4,
      basePrice: 35,
      image: "/images/cars/car3.png",
    },
    {
      name: "SUV",
      passengers: 4,
      luggageCapacity: 4,
      basePrice: 40,
      image: "/images/cars/car6.png",
    },
    {
      name: "Business",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 50,
      image: "/images/cars/car5.png",
    },
    {
      name: "Van",
      passengers: 8,
      luggageCapacity: 6,
      basePrice: 60,
      image: "/images/cars/car7.png",
    },
    {
      name: "Premium",
      passengers: 3,
      luggageCapacity: 3,
      basePrice: 150,
      image: "/images/cars/car4.png",
    },
    {
      name: "Minibus",
      passengers: 16,
      luggageCapacity: 16,
      basePrice: 100,
      image: "/images/cars/car8.png",
    },
    {
      name: "Bus",
      passengers: 50,
      luggageCapacity: 50,
      basePrice: 150,
      image: "/images/cars/car9.png",
    },
  ];

  const handleDurationSelect = (selectedDuration: string) => {
    setValue("duration", selectedDuration);
  };

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <InputField
          icon={"/svgs/location.svg"}
          showIcon={true}
          label="From"
          placeholder="Address, airport, hotel"
          type="text"
          {...register("from")}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />

        <div className="flex size-full items-start gap-5 overflow-x-auto whitespace-nowrap md:hidden">
          {vehicleCategories.map((category) => (
            <div
              key={category.name}
              className={cn(
                "col-start bg-Grey-10 min-w-[120px] cursor-pointer gap-2 rounded-lg border py-2",
                // Assuming there's a way to track selected vehicle in useHour, similar to useRide
                // For now, no active selection state is managed in useHour
                "border-Grey-10",
              )}
              // onClick={() => handleVehicleSelect(category)} // No vehicle selection in useHour yet
            >
              <div className="col-center w-full gap-3 px-3">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={80}
                  height={50}
                  objectFit="contain"
                />
                <div className="col-start text-Grey-900 gap-1 text-sm">
                  <p className="font-medium">{category.name}</p>
                  <div className="flex items-center gap-1">
                    <Image src={User} alt="passengers" />
                    <span>x {category.passengers}</span>
                    <Image src={BriefCase} alt="icon" />
                    <span>x {category.luggageCapacity}</span>
                  </div>
                </div>
              </div>
              <div className="flex-between w-full border-t px-4 pt-1">
                <p className="text-Grey-400 text-xs font-normal">From</p>
                <p className="text-Primary-800 text-sm font-semibold">
                  ${category.basePrice}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden grid-cols-2 gap-3 md:grid">
          {vehicleCategories.map((category) => (
            <div
              key={category.name}
              className={cn(
                "col-start bg-Grey-10 cursor-pointer gap-2 rounded-lg border py-2",
                // Assuming there's a way to track selected vehicle in useHour, similar to useRide
                "border-Grey-10",
              )}
              // onClick={() => handleVehicleSelect(category)} // No vehicle selection in useHour yet
            >
              <div className="flex-start w-full gap-3 px-3">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={80}
                  height={50}
                  objectFit="contain"
                />
                <div className="col-start text-Grey-900 gap-1 text-sm">
                  <p className="font-medium">{category.name}</p>
                  <div className="flex items-center gap-1">
                    <Image src={User} alt="passengers" />
                    <span>x {category.passengers}</span>
                    <Image src={BriefCase} alt="icon" />
                    <span>x {category.luggageCapacity}</span>
                  </div>
                </div>
              </div>
              <div className="flex-between w-full border-t px-4 pt-1">
                <p className="text-Grey-400 text-xs font-normal">From</p>
                <p className="text-Primary-800 text-sm font-semibold">
                  ${category.basePrice}
                </p>
              </div>
            </div>
          ))}
        </div>

        <DateTimePickerField
          name="pickup"
          label="When to pick up"
          date={pickupDate ? new Date(pickupDate) : undefined}
          onDateChange={(date) => setValue("pickup", date as Date)}
          time={pickupTime}
          onTimeChange={(time) => setValue("time", time)}
          errorMessage={errors.pickup || errors.time}
          required={false}
        />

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

        <div className="flex flex-col gap-y-1.5">
          <label htmlFor="duration" className="text-sm font-medium">
            Duration
          </label>
          <div className="flex gap-2">
            {["for 30mins", "for 1hour", "for 2hours", "for 3hours"].map(
              (d) => (
                <Button
                  key={d}
                  type="button"
                  variant={duration === d ? "default" : "outline"}
                  onClick={() => handleDurationSelect(d)}
                  className={cn(
                    "flex-grow",
                    duration === d
                      ? "bg-Primary-800 text-white"
                      : "border-Grey-100 bg-Grey-10 text-Grey-900",
                  )}
                >
                  {d}
                </Button>
              ),
            )}
          </div>
          {errors.duration && (
            <p className="text-Red-100 text-xs md:text-sm">
              {errors.duration.message}
            </p>
          )}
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
