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
import { Check, ChevronDown, Luggage, Search, User, Users } from "lucide-react";
import SubmitButton from "@/components/ui/buttons/submit-button";
import VehicleIcon from "@/components/icons/vehicle-icon";
import { cn } from "@/lib/utils";
import Image from "next/image";
import RadioButton from "@/components/ui/form/radio-button";
import MakeOfferSuccess from "./make-offer-success";

export default function MakeOfferForm() {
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
    handleToggleOption,
    defaultOptions,
  } = useMakeOffer({ id: "121212" });
  const { isSubmitting } = formState;

  const features = [
    { name: "Wifi", icon: "/svgs/offers/wifi.svg", value: "wifi" },
    { name: "Water", icon: "/svgs/offers/drinks.svg", value: "water" },
    { name: "Charger", icon: "/svgs/offers/charge.svg", value: "charger" },
    {
      name: "Disabled",
      icon: "/svgs/offers/booster-seat.svg",
      value: "disabled",
    },
    {
      name: "Armored",
      icon: "/svgs/offers/protected-glass.svg",
      value: "armored",
    },
    {
      name: "Air conditioner",
      icon: "/svgs/offers/ac.svg",
      value: "airConditioner",
    },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-4 p-4">
      <Controller
        control={control}
        name="validFor"
        render={({ field }) => (
          <div className="col-start gap-2">
            <label className="text-sm font-medium">Valid for</label>
            <Dialog
              open={isLimitedTimeOfferModalOpen}
              onOpenChange={setIsLimitedTimeOfferModalOpen}
            >
              <DialogTrigger asChild>
                <button className="bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4">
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
                  {[
                    "30min",
                    "1h",
                    "2h",
                    "8h",
                    "12h",
                    "1d",
                    "2d",
                    "4d",
                    "6d",
                  ].map((time) => (
                    <div
                      key={time}
                      className="flex-between cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => {
                        field.onChange(time);
                        setIsLimitedTimeOfferModalOpen(false);
                      }}
                    >
                      <span>{time}</span>
                      {field.value === time && <Check />}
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
        name="selectedVehicle"
        render={({ field }) => (
          <div>
            <label className="text-sm font-medium">Select vehicle</label>
            <Dialog
              open={isVehicleModalOpen}
              onOpenChange={setIsVehicleModalOpen}
            >
              <DialogTrigger asChild>
                <div>
                  <button className="bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4">
                    <div className="flex-start gap-2">
                      <VehicleIcon />
                      {field.value ? field.value : "Select vehicle"}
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
                  <div className="relative w-full py-3">
                    <Search className="text-muted-foreground absolute top-[40%] left-[2%] h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search"
                      className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      // value={searchTerm}
                      // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      //   setSearchTerm(e.target.value)
                      // }
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      field.onChange("Toyota Avalon IKE4340");
                      setIsVehicleModalOpen(false);
                    }}
                    className="border-Grey-100 relative w-full rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-Grey-50 size-[100px] rounded-md"></div>
                      <div className="col-start gap-3">
                        <h5 className="text-Grey-900 text-lg font-semibold">
                          Toyota Avalon
                        </h5>
                        <div className="flex-start gap-2">
                          <p className="text-Grey-600 text-sm font-medium md:text-base">
                            2020
                          </p>
                          <span className="bg-Green-300 size-2 rounded-full" />
                          <span className="bg-Grey-50 text-Grey-600 rounded px-3 py-1.5 text-xs font-medium">
                            IKE4340
                          </span>
                        </div>
                        <div className="flex-start gap-3">
                          <p className="text-sm font-semibold md:text-base">
                            Comfort
                          </p>
                          <div className="flex-start gap-1">
                            <Users className="size-4" fill="#000" />
                            <p className="text-sm font-medium">X 6</p>
                          </div>
                          <div className="flex-start gap-1">
                            <Luggage className="size-4" fill="#000" />
                            <p className="text-sm font-semibold md:text-base">
                              X 6
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {field.value === "Toyota Avalon IKE4340" && (
                      <Check className="absolute top-2 right-4" />
                    )}
                  </button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />

      <Controller
        control={control}
        name="selectedDriver"
        render={({ field }) => (
          <div>
            <label className="text-sm font-medium">Select driver</label>
            <Dialog
              open={isDriverModalOpen}
              onOpenChange={setIsDriverModalOpen}
            >
              <DialogTrigger asChild>
                <div>
                  <button className="bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4">
                    <div className="flex-start gap-2">
                      <User className="mr-2 h-4 w-4" />
                      {field.value ? field.value : "Select driver"}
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
                <div className="w-full space-y-3 px-4">
                  <div className="relative w-full py-3">
                    <Search className="text-muted-foreground absolute top-[40%] left-[2%] h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search driver"
                      className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      // value={searchTerm}
                      // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      //   setSearchTerm(e.target.value)
                      // }
                    />
                  </div>
                  <div className="w-full pb-6">
                    <div className="border-Grey-100 space-y-2 rounded-lg border px-5 py-4">
                      <p className="text-Aqua-300 bg-Aqua-0 border-Aqua-300 w-fit rounded border px-3 py-1.5 text-sm">
                        Default Driver
                      </p>
                      <div
                        className="flex cursor-pointer items-center justify-between"
                        onClick={() => {
                          field.onChange("Full Name");
                          setIsDriverModalOpen(false);
                        }}
                      >
                        <div className="col-start gap-2">
                          <p className="text-base font-medium">Full Name</p>
                          <p className="text-sm font-normal md:text-base">
                            +234 7066995652
                          </p>
                        </div>
                        {field.value === "Full Name" && <Check />}
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />
      <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-6">
        {features.map((feature) => (
          <button
            type="button"
            onClick={() => handleToggleOption(feature.value)}
            className="col-center gap-2"
            key={feature.name}
          >
            <div
              className={cn(
                "flex-center relative size-16 rounded-lg border",
                defaultOptions.includes(feature.value)
                  ? "border-Primary-300"
                  : "border-Grey-100",
              )}
            >
              <Image
                src={feature.icon}
                alt="icons"
                width={24}
                height={24}
                className="size-6"
              />
              {defaultOptions.includes(feature.value) && (
                <div className="absolute top-1 right-1 size-4 items-center justify-center rounded-full">
                  <RadioButton selected={true} className="size-4!" />
                </div>
              )}
            </div>
            <span className="mt-1 truncate text-center text-xs font-medium">
              {feature.name}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-Aqua-0 text-Aqua-300 mt-4 rounded-lg p-3 text-sm">
        The lower your price, the higher the chance that you will be selected!
        Price is all-inclusive (parking fee, toll roads etc.)
      </div>

      <Controller
        control={control}
        name="price"
        render={({ field }) => (
          <div className="flex-1">
            <label className="text-sm font-medium">Price</label>
            <Input
              type="number"
              placeholder="$ 50"
              className="bg-Grey-10 border-Grey-100 h-12"
              min={1}
              {...field}
            />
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
        Recommended: <span className="font-bold">$100</span>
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
