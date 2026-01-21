"use client";

import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useMakeOffer from "./hooks/use-make-offer";
import { Controller } from "react-hook-form";
import HourIcon from "@/components/icons/hour-icon";
import { Check, ChevronDown, Luggage, User, Users } from "lucide-react";
import SubmitButton from "@/components/ui/buttons/submit-button";
import VehicleIcon from "@/components/icons/vehicle-icon";
import { cn } from "@/lib/utils";
import Image from "next/image";
import RadioButton from "@/components/ui/form/radio-button";
import MakeOfferSuccess from "./make-offer-success";
import { COUNTRY_TO_CURRENCY_MAP, LIMITED_TIME_OFFERS, VEHICLES_OFFERS } from "@/mocks/constants";
import { useCarrier } from "@/context/carrier-context";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import React from "react";
import { useAuthentication } from "@/context/authenticaion-context";
import { getPriceStatus, parsePriceRange } from "@/helpers/string";
import { getCountryCodeFromAddress } from "@/utils/country-data";
import { getCurrencySymbol } from "@/lib/currency";

type MakeOfferFormProps = {
  id: number;
  recommededPrice: string;
  request_type: string;
  pickup: string;
};

export default function MakeOfferForm({
  id,
  recommededPrice,
  request_type,
  pickup,
}: MakeOfferFormProps) {
  const {
    onSubmit,
    formState,
    control,
    successModalOpen,
    setSuccessModalOpen,
    isVehicleModalOpen,
    setIsVehicleModalOpen,
    isDriverModalOpen,
    setIsDriverModalOpen,
    isLimitedTimeOfferModalOpen,
    setIsLimitedTimeOfferModalOpen,
    selectedVehicleId,
    selectedDriverId,
    watch,
  } = useMakeOffer({ id, request_type });
  const { isSubmitting, errors } = formState;
  const { user } = useAuthentication();
  const { vehicles, drivers } = useCarrier();

  const selectedVehicle = React.useMemo(() => {
    return vehicles?.find((v) => v.id.toString() === selectedVehicleId);
  }, [vehicles, selectedVehicleId]);

  const selectedVehicleLabel = selectedVehicle
    ? `${selectedVehicle.brand ?? "Unknown"} ${selectedVehicle.model ?? ""}`.trim()
    : "Select vehicle";

  const selectedDriver = React.useMemo(() => {
    return drivers?.find((v) => v.id.toString() === selectedDriverId);
  }, [drivers, selectedDriverId]);

  const selectedDriverLabel = selectedDriver
    ? `${selectedDriver.fullname ?? ""}`.trim()
    : "Select driver";

  const priceRange = parsePriceRange(recommededPrice) ?? undefined;

  const offerPrice = watch("offer_price");
  const priceStatus = getPriceStatus(offerPrice ?? "", priceRange);

  const fromCountryCode = getCountryCodeFromAddress(pickup || "");
  const currency = fromCountryCode
    ? COUNTRY_TO_CURRENCY_MAP[fromCountryCode] || "USD"
    : "USD"; // fallback if unknown

  return (
    <form onSubmit={onSubmit} className="space-y-4 p-4">
      <Controller
        control={control}
        name="offer_validity"
        render={({ field }) => (
          <div className="col-start gap-2">
            <label className="text-sm font-medium">Valid for</label>
            <Dialog
              open={isLimitedTimeOfferModalOpen}
              onOpenChange={setIsLimitedTimeOfferModalOpen}
            >
              <DialogTrigger asChild>
                <button
                  className={cn(
                    "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4",
                    errors.offer_validity && "border-Red-100",
                  )}
                >
                  <div className="flex-start gap-2">
                    <HourIcon />
                    {field.value ? field.value : "Select time"}
                  </div>
                  <ChevronDown />
                </button>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="text-start!">
                    Limited time offer
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-2 px-4 pb-10">
                  {LIMITED_TIME_OFFERS.map((time) => (
                    <div
                      key={time.value}
                      className="flex-between cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => {
                        field.onChange(time.value);
                        setIsLimitedTimeOfferModalOpen(false);
                      }}
                    >
                      <span>{time.name}</span>
                      {field.value === String(time.value) && <Check />}
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />

      <Controller
        control={control}
        name="carrier_vehicle"
        render={({ field }) => (
          <div>
            <label className="text-sm font-medium">Select vehicle</label>
            <Dialog
              open={isVehicleModalOpen}
              onOpenChange={setIsVehicleModalOpen}
            >
              <DialogTrigger asChild>
                <div>
                  <button
                    className={cn(
                      "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4",
                      errors.carrier_vehicle && "border-Red-100",
                    )}
                  >
                    <div className="flex-start gap-2">
                      <VehicleIcon />
                      {selectedVehicleLabel}
                    </div>
                    <ChevronDown />
                  </button>
                </div>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="text-start!">
                    Select Vehicle
                  </DialogTitle>
                </DialogHeader>
                <div className="w-full px-4 py-3">
                  {vehicles && vehicles.length === 0 ? (
                    <div className="w-full rounded-lg bg-white">
                      <EmptyUI
                        iconSource="/svgs/no-ride.svg"
                        content="No Vehicles"
                        descripton="All Vehicle will be shown here."
                      />
                    </div>
                  ) : (
                    vehicles &&
                    vehicles?.map((vehicle) => (
                      <button
                        key={vehicle.id}
                        type="button"
                        onClick={() => {
                          field.onChange(String(vehicle.id));
                          setIsVehicleModalOpen(false);
                        }}
                        className="border-Grey-100 relative w-full rounded-lg border p-4"
                      >
                        <div className="flex items-center gap-4">
                          <Image
                            src={
                              vehicle.primary_picture
                                ? vehicle.primary_picture
                                : "/svgs/no-ride.svg"
                            }
                            alt={`${vehicle.brand} Vehicle image`}
                            width={100}
                            height={100}
                            className="rounded object-cover"
                          />
                          <div className="col-start gap-3">
                            <h5 className="text-Grey-900 text-lg font-semibold">
                              {vehicle.brand} {vehicle.model}
                            </h5>
                            <div className="flex-start gap-2">
                              <p className="text-Grey-600 text-sm font-medium md:text-base">
                                {vehicle.year}
                              </p>
                              <span className="bg-Green-300 size-2 rounded-full" />
                              <span className="bg-Grey-50 text-Grey-600 rounded px-3 py-1.5 text-xs font-medium">
                                {vehicle.plate_number}
                              </span>
                            </div>
                            <div className="flex-start gap-3">
                              <p className="text-sm font-semibold md:text-base">
                                {vehicle.model}
                              </p>
                              <div className="flex-start gap-1">
                                <Users className="size-4" fill="#000" />
                                <p className="text-sm font-medium">
                                  X {vehicle.no_of_passengers}
                                </p>
                              </div>
                              <div className="flex-start gap-1">
                                <Luggage className="size-4" fill="#000" />
                                <p className="text-sm font-semibold md:text-base">
                                  X {vehicle.no_of_luggage}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        {field.value === vehicle.id.toString() && (
                          <Check className="absolute top-2 right-4" />
                        )}
                      </button>
                    ))
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />

      <Controller
        control={control}
        name="carrier_vehicle_driver"
        render={({ field }) => (
          <div>
            <label className="text-sm font-medium">
              Select driver{" "}
              <span className="text-Grey-400 text-xs font-normal">
                (Optional)
              </span>
            </label>
            <Dialog
              open={isDriverModalOpen}
              onOpenChange={setIsDriverModalOpen}
            >
              <DialogTrigger asChild>
                <div>
                  <button
                    className={cn(
                      "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4",
                      errors.carrier_vehicle_driver && "border-Red-100",
                    )}
                  >
                    <div className="flex-start gap-2">
                      <User className="mr-2 h-4 w-4" />
                      {selectedDriverLabel}
                    </div>

                    <ChevronDown />
                  </button>
                </div>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="text-start!">
                    Select driver
                  </DialogTitle>
                </DialogHeader>
                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsDriverModalOpen(false);
                    }}
                    className="w-full space-y-3 px-4"
                  >
                    <div className="w-full pb-6">
                      <div className="border-Grey-100 space-y-2 rounded-lg border px-5 py-4">
                        <p className="text-Aqua-300 bg-Aqua-0 border-Aqua-300 w-fit rounded border px-3 py-1.5 text-sm">
                          Default Driver
                        </p>
                        <div className="flex cursor-pointer items-center justify-between">
                          <div className="col-start gap-2">
                            <p className="text-base font-medium">
                              {user.fullname}
                            </p>
                            <p className="text-sm font-normal md:text-base">
                              {user.email}
                            </p>
                          </div>
                          {field.value === user.id.toString() && <Check />}
                        </div>
                      </div>
                    </div>
                  </button>
                )}

                {drivers && drivers.length === 0 ? (
                  <div className="w-full rounded-lg bg-white">
                    <EmptyUI
                      iconSource="/svgs/no-ride.svg"
                      content="No Driver register"
                      descripton="All driver under you will be shown here."
                    />
                  </div>
                ) : (
                  drivers &&
                  drivers?.map((user) => (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => {
                        field.onChange(String(user.id));
                        setIsDriverModalOpen(false);
                      }}
                      className="w-full space-y-3 px-4"
                    >
                      <div className="w-full pb-6">
                        <div className="border-Grey-100 space-y-2 rounded-lg border px-5 py-4">
                          <p className="text-Aqua-300 bg-Aqua-0 border-Aqua-300 w-fit rounded border px-3 py-1.5 text-sm">
                            Default Driver
                          </p>
                          <div className="flex cursor-pointer items-center justify-between">
                            <div className="col-start gap-2">
                              <p className="text-base font-medium">
                                {user.fullname}
                              </p>
                              <p className="text-sm font-normal md:text-base">
                                {user.email}
                              </p>
                            </div>
                            {field.value === user.id.toString() && <Check />}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </DialogContent>
            </Dialog>
          </div>
        )}
      />
      {["ride_offer", "hourly_ride"].includes(request_type) && (
        <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-6">
          {VEHICLES_OFFERS.map((feature) => (
            <Controller
              key={feature.value}
              name={`has_${feature.value}` as MAKE_VEHICLE_OFFERS}
              control={control}
              render={({ field }) => (
                <button
                  type="button"
                  onClick={() => field.onChange(!field.value)}
                  className="col-center gap-2"
                >
                  <div
                    className={cn(
                      "flex-center relative size-16 rounded-lg border",
                      field.value ? "border-Primary-300" : "border-Grey-100",
                    )}
                  >
                    <Image
                      src={feature.icon}
                      alt="icons"
                      width={24}
                      height={24}
                      className="size-6"
                    />
                    {field.value && (
                      <div className="absolute top-1 right-1 size-4 items-center justify-center rounded-full">
                        <RadioButton selected={true} className="size-4!" />
                      </div>
                    )}
                  </div>
                  <span className="mt-1 truncate text-center text-xs font-medium">
                    {feature.name}
                  </span>
                </button>
              )}
            />
          ))}
        </div>
      )}

      <div className="bg-Aqua-0 text-Aqua-300 mt-4 rounded-lg p-3 text-sm">
        Remember that: the lower your fare price quote, the higher the chance
        that you will be chosen by the Passenger. Your fare price quote should
        include parking fee, toll road fee, etc.
      </div>

      {priceStatus !== "invalid" && (
        <p
          className={cn("mt-1 text-sm font-medium", {
            "text-red-500": ["too_high", "too_low"].includes(priceStatus),
            "text-yellow-600": priceStatus === "fair",
            "text-green-600": ["excellent", "good"].includes(priceStatus),
          })}
        >
          {priceStatus === "too_high" && "Very high price — low chances"}
          {priceStatus === "too_low" && "Too low — enter a realistic price"}
          {priceStatus === "excellent" && "Excellent price — high chances"}
          {priceStatus === "good" && "Good price — medium chances"}
          {priceStatus === "fair" && "Fair price — average chances"}
        </p>
      )}

      <Controller
        control={control}
        name="offer_price"
        rules={{
          validate: (value: string) => {
            const numericValue = Number(value);

            if (Number.isNaN(numericValue)) {
              return "Please enter a valid number";
            }

            if (!/^\d+(\.\d{1,2})?$/.test(value)) {
              return "Please enter a valid price (up to 2 decimals)";
            }

            if (priceRange) {
              if (numericValue < priceRange.min) {
                return `Price must be at least ${getCurrencySymbol(currency)}${priceRange.min}`;
              }

              if (numericValue > priceRange.max) {
                return `Price must not exceed ${getCurrencySymbol(currency)}${priceRange.max}`;
              }
            }

            return true;
          },
        }}
        render={({ field, fieldState }) => (
          <div className="flex-1">
            <label className="text-sm font-medium">Price</label>

            <Input
              {...field}
              type="number"
              step="0.01"
              min={priceRange?.min}
              max={priceRange?.max}
              placeholder={priceRange ? `${recommededPrice}` : "Enter price"}
              className={cn("bg-Grey-10 border-Grey-100 h-12", {
                "border-Red-100": fieldState.error,
              })}
            />

            {fieldState.error && (
              <p className="mt-1 text-sm text-red-500">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      {/* <div className="mt-4 flex space-x-4">
        <Controller
          control={control}
          name="price"
          render={({ field }) => (
            <div className="flex-1">
              <label className="flex-start gap-2 text-sm font-medium">
                Price{" "}
                <span className="flex-center text-Aqua-300 text-xs font-semibold">
                  <span className="bg-Aqua-300 flex-center size-4 rounded-full text-white">
                    A
                  </span>{" "}
                  &#8594;
                  <span className="bg-Aqua-300 flex-center size-4 rounded-full text-white">
                    B
                  </span>
                </span>
              </label>
              <Input type="number" placeholder="$ 50" className="bg-Grey-10 border-Grey-100 h-12"
              min={1} {...field} />
            </div>
          )}
        />
        <Controller
          control={control}
          name="price2"
          render={({ field }) => (
            <div className="flex-1">
              <label className="flex-start gap-2 text-sm font-medium">
                Price{" "}
                <span className="flex-center text-Aqua-300 text-xs font-semibold">
                  <span className="bg-Aqua-300 flex-center size-4 rounded-full text-white">
                    B
                  </span>{" "}
                  &#8594;
                  <span className="bg-Aqua-300 flex-center size-4 rounded-full text-white">
                    A
                  </span>
                </span>
              </label>
              <Input type="number" placeholder="$ 50" className="bg-Grey-10 border-Grey-100 h-12"
              min={1} {...field} />
            </div>
          )}
        />
      </div> */}
      <p className="text-Grey-700 text-sm font-medium">
        Recommended: <span className="font-bold">{recommededPrice}</span>
      </p>

      <SubmitButton
        isSubmitting={isSubmitting}
        className="bg-Grey-900! hover:bg-Grey-90! mt-6 px-6"
      >
        Offer
      </SubmitButton>
      <MakeOfferSuccess
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
      />
    </form>
  );
}
