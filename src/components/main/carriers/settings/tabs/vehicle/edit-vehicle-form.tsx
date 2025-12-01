"use client";

import Image from "next/image";
import { useEditVehicleForm } from "./hooks/use-edit-vehicle-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { Minus, PlusIcon, Trash2 } from "lucide-react";
import RadioButton from "@/components/ui/form/radio-button";
import { cn } from "@/lib/utils";

export default function EditVehicleForm() {
  const {
    setValue,
    formState: { errors, isSubmitting },
    onSubmit,
    carPhotos,
    defaultOptions,
    autocancelBeforeRide,
    autocancelAfterRide,
    toggleOption,
    handlePhotoUpload,
    handleRemovePhoto,
  } = useEditVehicleForm();

  const optionsData = [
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
    <form onSubmit={onSubmit} className="col-start w-full gap-5">
      <div className="border-Grey-100 flex-start relative w-full gap-6 rounded-lg border p-4">
        {/* <div className="flex-center bg-Grey-50 size-[100px] rounded-lg">
          <span className="text-xs font-semibold">No image</span>
        </div> */}
        <div className="col-start flex-1 gap-2">
          <div className="flex-between w-full">
            <h3 className="text-lg font-semibold">Toyota Avalon</h3>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.833 5.83301V14.999C15.833 16.8399 14.3408 18.3328 12.5 18.333H7.5C5.65905 18.333 4.16602 16.84 4.16602 14.999V5.83301H15.833ZM8.33301 8.54102C7.98783 8.54102 7.70801 8.82084 7.70801 9.16602V14.999C7.70801 15.3442 7.98783 15.624 8.33301 15.624C8.67819 15.624 8.95801 15.3442 8.95801 14.999V9.16602C8.95801 8.82084 8.67819 8.54102 8.33301 8.54102ZM11.666 8.54102C11.321 8.54119 11.041 8.82095 11.041 9.16602V14.999C11.041 15.3441 11.321 15.6238 11.666 15.624C12.0112 15.624 12.291 15.3442 12.291 14.999V9.16602C12.291 8.82084 12.0112 8.54102 11.666 8.54102ZM10.7744 1.66602C11.3317 1.66603 11.852 1.94455 12.1611 2.4082L12.916 3.54102H16.041C16.3862 3.54102 16.666 3.82084 16.666 4.16602C16.666 4.51119 16.3862 4.79102 16.041 4.79102H3.95801C3.61283 4.79102 3.33301 4.51119 3.33301 4.16602C3.33301 3.82084 3.61283 3.54102 3.95801 3.54102H7.08301L7.83789 2.4082C8.14693 1.94464 8.66749 1.66614 9.22461 1.66602H10.7744Z"
                fill="#DF1C41"
              />
            </svg>
          </div>
          <div className="flex-start gap-2">
            <span className="text-lg font-semibold">2020</span>
            <div className="bg-Primary-300 size-2 rounded-full" />
            <span className="border-Grey-100 bg-Grey-10 rounded-full border px-2 py-1.5 text-xs font-semibold">
              IKE4340
            </span>
          </div>
          <div className="flex-start gap-3">
            <h6 className="text-lg font-semibold">Comfort</h6>
            <div className="flex-start gap-1.5">
              <Image
                src={"/svgs/user.svg"}
                alt="user icon"
                className="size-4"
                width={16}
                height={16}
              />
              <span className="text-base font-semibold">X 6</span>
              <Image
                src={"/svgs/briefcase.svg"}
                alt="briefcase icon"
                className="size-4"
                width={16}
                height={16}
              />
              <span className="text-base font-semibold">X 6</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <div className="flex w-full flex-wrap items-start justify-start gap-3 md:items-center md:justify-between">
          <div className="col-start gap-1">
            <h3 className="text-sm font-semibold">Upload Car Photo</h3>
            <p className="text-Grey-400 text-sm font-normal">
              Upload atleast 1 Picture
            </p>
          </div>
          <label htmlFor="carPhotoUpload" className="cursor-pointer">
            <span className="bg-Grey-50 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium">
              <PlusIcon /> Add
            </span>
            <input
              id="carPhotoUpload"
              type="file"
              multiple
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </label>
        </div>
        <div className="mt-2 flex gap-3 overflow-x-auto">
          {carPhotos.map((photo, index) => (
            <div
              key={index}
              className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50"
            >
              <Image
                src={photo}
                alt={`Car photo ${index + 1}`}
                className="h-full w-full object-cover"
                fill
              />
              <button
                type="button"
                className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-white"
                onClick={() => handleRemovePhoto(index)}
              >
                <Trash2 size={16} color={"#DF1C41"} />
              </button>
            </div>
          ))}
        </div>
        {errors.carPhotos && (
          <p className="text-sm text-red-600">{errors.carPhotos.message}</p>
        )}
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <label className="text-sm font-semibold">
          Default options{" "}
          <span className="text-Grey-500 text-xs">
            (select the items u can offers)
          </span>
        </label>
        <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-6">
          {optionsData.map((feature) => (
            <button
              type="button"
              onClick={() => toggleOption(feature.value)}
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
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <label className="text-sm font-semibold">Autocancel offers</label>
        <p className="text-Grey-700 text-sm">
          When your offer is selected by a passenger, all other offers for the
          rides scheduled at the same time will be canceled automatically Extra
          period between rides in minutes
        </p>
        <div className="flex-start w-full gap-2">
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-full bg-gray-200 p-1 text-gray-700 hover:bg-gray-300"
            onClick={() =>
              setValue(
                "autocancelBeforeRide",
                Math.max(0, autocancelBeforeRide - 1),
              )
            }
          >
            <Minus />
          </button>
          <input
            type="text"
            value={autocancelBeforeRide}
            readOnly
            className="border-Grey-100 h-12 w-16 rounded-lg border text-center"
          />
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-full bg-gray-200 p-1 text-gray-700 hover:bg-gray-300"
            onClick={() =>
              setValue("autocancelBeforeRide", autocancelBeforeRide + 1)
            }
          >
            <PlusIcon />
          </button>
          <label className="text-Grey-700 ml-4 text-sm font-medium">
            before the ride
          </label>
        </div>
        {errors.autocancelBeforeRide && (
          <p className="text-sm text-red-600">
            {errors.autocancelBeforeRide.message}
          </p>
        )}

        <div className="flex-start w-full gap-2">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 p-1 text-gray-700 hover:bg-gray-300"
            onClick={() =>
              setValue(
                "autocancelAfterRide",
                Math.max(0, autocancelAfterRide - 1),
              )
            }
          >
            <Minus />
          </button>
          <input
            type="number"
            value={autocancelAfterRide}
            readOnly
            className="border-Grey-100 h-12 w-16 rounded-lg border text-center"
          />

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 p-1 text-gray-700 hover:bg-gray-300"
            onClick={() =>
              setValue("autocancelAfterRide", autocancelAfterRide + 1)
            }
          >
            <PlusIcon />
          </button>
          <label className="text-Grey-700 ml-4 text-sm font-medium">
            after the ride
          </label>
        </div>
        {errors.autocancelAfterRide && (
          <p className="text-sm text-red-600">
            {errors.autocancelAfterRide.message}
          </p>
        )}
      </div>
      <SubmitButton
        isSubmitting={isSubmitting}
        className="bg-Grey-900! hover:bg-Grey-90!"
      >
        Save
      </SubmitButton>
    </form>
  );
}
