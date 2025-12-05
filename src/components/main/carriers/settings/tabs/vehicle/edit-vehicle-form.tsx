"use client";

import Image from "next/image";
import { useEditVehicleForm } from "./hooks/use-edit-vehicle-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { Minus, PlusIcon, Trash2 } from "lucide-react";
import RadioButton from "@/components/ui/form/radio-button";
import { cn } from "@/lib/utils";
import { VEHICLES_OFFERS } from "@/mocks/constants";
import DeleteVehicleModal from "./modals/delete-vehicle-modal";
import { Controller } from "react-hook-form";

export default function EditVehicleForm({
  primary_picture,
  brand,
  id,
  model,
  year,
  plate_number,
  no_of_passengers,
  no_of_luggage,
  pictures,
  wifi,
  ac,
  charger,
  armored,
  water,
  disabled,
  color,
  status,
}: SingleCarrierVehicleList) {
  const vehicle = {
    brand,
    model,
    year,
    color,
    plate_number,
    no_of_passengers,
    no_of_luggage,
    wifi,
    ac,
    charger,
    armored,
    water,
    disabled,
    status,
  };

  const {
    setValue,
    formState: { errors, isSubmitting },
    onSubmit,
    autocancelBeforeRide,
    autocancelAfterRide,
    control,
  } = useEditVehicleForm({
    id,
    vehicle,
    defaultValues: {
      wifi,
      ac,
      charger,
      armored,
      water,
      disabled,
      autocancelBeforeRide: 15,
      autocancelAfterRide: 15,
    },
  });

  return (
    <form onSubmit={onSubmit} className="col-start w-full gap-5">
      <div className="border-Grey-100 flex-start relative w-full gap-6 rounded-lg border p-4">
        <Image
          src={primary_picture ? primary_picture : "/svgs/no-ride.svg"}
          alt={`${brand} Vehicle image`}
          width={100}
          height={100}
          className="rounded object-cover"
        />
        <div className="col-start flex-1 gap-2">
          <div className="flex-between w-full">
            <h3 className="text-lg font-semibold">
              {brand} {model}
            </h3>
            <DeleteVehicleModal brand={`${brand} ${model}`} id={id} />
          </div>
          <div className="flex-start gap-2">
            <span className="text-lg font-semibold">{year}</span>
            <div className="bg-Primary-300 size-2 rounded-full" />
            <span className="border-Grey-100 bg-Grey-10 rounded-full border px-2 py-1.5 text-xs font-semibold">
              {plate_number}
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
              <span className="text-base font-semibold">
                X {no_of_passengers}
              </span>
              <Image
                src={"/svgs/briefcase.svg"}
                alt="briefcase icon"
                className="size-4"
                width={16}
                height={16}
              />
              <span className="text-base font-semibold">X {no_of_luggage}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <div className="flex w-full flex-wrap items-start justify-start gap-3 sm:items-center sm:justify-between">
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
              // onChange={handlePhotoUpload}
            />
          </label>
        </div>
        <div className="mt-2 flex gap-3 overflow-x-auto">
          {pictures.map((photo) => (
            <div
              key={photo.id}
              className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50"
            >
              <Image
                src={photo.picture}
                alt={`Car photo`}
                className="h-full w-full object-cover"
                fill
              />
              <button
                type="button"
                className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-white"
                // onClick={() => handleRemovePhoto(index)}
              >
                <Trash2 size={16} color={"#DF1C41"} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <label className="text-sm font-semibold">
          Default options{" "}
          <span className="text-Grey-500 text-xs">
            (select the items u can offers)
          </span>
        </label>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-4">
          {VEHICLES_OFFERS.map((feature) => (
            <Controller
              key={feature.value}
              name={feature.value as VEHICLE_OFFERS}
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
      </div>
      <div className="border-Grey-100 col-start relative w-full gap-4 rounded-lg border p-4">
        <label className="text-sm font-semibold">Autocancel offers</label>
        <p className="text-Grey-700 text-sm">
          When your offer is selected by a passenger, all other offers for the
          rides scheduled at the same time will be canceled automatically Extra
          period between rides in minutes
        </p>
        <div className="flex-start w-full gap-1 sm:gap-2">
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
          <label className="text-Grey-700 ml-4 text-xs font-medium sm:text-sm">
            before the ride
          </label>
        </div>
        {errors.autocancelBeforeRide && (
          <p className="text-sm text-red-600">
            {errors.autocancelBeforeRide.message}
          </p>
        )}

        <div className="flex-start w-full gap-1 sm:gap-2">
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
          <label className="text-Grey-700 ml-4 text-xs font-medium sm:text-sm">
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
