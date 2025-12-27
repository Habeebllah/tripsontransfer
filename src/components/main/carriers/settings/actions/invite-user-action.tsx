"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useInviteUser } from "./hooks/use-invite-user";
import BaseButton from "@/components/ui/buttons/base-button";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { cn } from "@/lib/utils";
import { Check, ChevronDown, Luggage, Upload, Users } from "lucide-react";
import { useCarrier } from "@/context/carrier-context";
import Image from "next/image";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import VehicleIcon from "@/components/icons/vehicle-icon";
import React from "react";
import { Controller } from "react-hook-form";
import { PhoneInput } from "react-international-phone";

export default function InviteUserAction({ driverId }: { driverId: number }) {
  const {
    isSubmitting,
    showModal,
    setShowModal,
    selectedRole,
    handleSelectRole,
    onSubmit,
    register,
    errors,
    setValue,
    watch,
    selectedVehicleId,
    isVehicleModalOpen,
    setIsVehicleModalOpen,
    control,
  } = useInviteUser({ driverId });
  const { vehicles } = useCarrier();

  const selectedVehicle = React.useMemo(() => {
    return vehicles?.find((v) => v.id.toString() === selectedVehicleId);
  }, [vehicles, selectedVehicleId]);

  const selectedVehicleLabel = selectedVehicle
    ? `${selectedVehicle.brand ?? "Unknown"} ${selectedVehicle.model ?? ""}`.trim()
    : "Select vehicle";

  const roleDataOptions = [
    {
      label: "Carrier’s Manager",
      value: "carrier",
    },
    {
      label: "Driver",
      value: "driver",
    },
    {
      label: "Manager",
      value: "manager",
    },
  ];

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger asChild>
        <BaseButton className="bg-Grey-900! hover:bg-Grey-90! w-full">
          Add New User
        </BaseButton>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Add Driver
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={onSubmit}
          encType="multipart/form-data"
          className="w-full space-y-5 px-5 pb-6"
        >
          <Controller
            control={control}
            name="vehicle_id"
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

          <InputField
            icon={""}
            showIcon={false}
            label="Driver's Fullname"
            placeholder="Enter driver's fullname"
            type="text"
            {...register("fullname")}
            errorMessage={errors.fullname}
            required
          />
          <InputField
            icon={""}
            showIcon={false}
            label="Driver's Email"
            placeholder="Enter driver's email address"
            type="email"
            {...register("email")}
            errorMessage={errors.email}
            required
          />

          <div className="border-Grey-100 bg-Grey-10 has-[input:focus]:border-Primary-500 flex w-full items-center rounded-lg">
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  defaultCountry="ua"
                  value={field.value}
                  countrySelectorStyleProps={{
                    className: "h-12!",
                    buttonClassName: "h-full!",
                  }}
                  onChange={field.onChange}
                  className="w-full!"
                  inputClassName="h-12! grow"
                />
              )}
            />
          </div>
          <div className="col-start my-6 w-full gap-3">
            <label
              htmlFor="roles"
              className="text-grey-900 text-sm font-medium"
            >
              Roles
            </label>
            <div className="w-full flex-row flex-wrap items-center gap-3">
              {roleDataOptions.map((role) => (
                <button
                  type="button"
                  key={role.value}
                  className={cn(
                    "ml-4 rounded-full border px-4 py-2 first:ml-0",
                    selectedRole === role.value
                      ? "border-green-500 bg-green-100"
                      : "border-Grey-300 bg-grey-10",
                  )}
                  onClick={() => handleSelectRole(role.value)}
                >
                  <span
                    className={cn(
                      "text-sm font-medium",
                      selectedRole === role.value
                        ? "text-green-700"
                        : "text-Grey-900",
                    )}
                  >
                    {role.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="col-start my-6 w-full gap-2">
            <label
              className="text-Grey-900 text-sm font-medium"
              htmlFor="driver_license_front"
            >
              Driver’s Front Driver License
            </label>

            <input
              id="driver_license_front"
              type="file"
              accept="image/jpg, image/jpeg, image/png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("driver_license_front", file);
                }
              }}
            />

            <button
              type="button"
              onClick={() =>
                document.getElementById("driver_license_front")?.click()
              }
              className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-lg border p-1"
            >
              <div className="flex-start bg-Grey-50 border-Grey-50 gap-2 rounded-lg border px-4 py-1.5 text-sm font-medium">
                <Upload />
                <span>Upload Files</span>
              </div>

              <span className="text-Grey-300 text-sm font-normal md:text-base">
                {watch("driver_license_front")
                  ? watch("driver_license_front")?.name
                  : "or drop file"}
              </span>
            </button>

            {errors.driver_license_front && (
              <p className="text-xs text-red-500">
                {String(errors.driver_license_front?.message || "")}
              </p>
            )}
          </div>

          <div className="col-start my-6 w-full gap-2">
            <label
              className="text-Grey-900 text-sm font-medium"
              htmlFor="driver_license_back"
            >
              Driver’s Back Driver License
            </label>

            <input
              id="driver_license_back"
              type="file"
              accept="image/jpg, image/jpeg, image/png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("driver_license_back", file);
                }
              }}
            />

            <button
              type="button"
              onClick={() =>
                document.getElementById("driver_license_back")?.click()
              }
              className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-lg border p-1"
            >
              <div className="flex-start bg-Grey-50 border-Grey-50 gap-2 rounded-lg border px-4 py-1.5 text-sm font-medium">
                <Upload />
                <span>Upload Files</span>
              </div>

              <span className="text-Grey-300 text-sm font-normal md:text-base">
                {watch("driver_license_back")
                  ? watch("driver_license_back")?.name
                  : "or drop file"}
              </span>
            </button>

            {errors.driver_license_back && (
              <p className="text-xs text-red-500">
                {String(errors.driver_license_back?.message || "")}
              </p>
            )}
          </div>

          <div className="col-start my-6 w-full gap-2">
            <label
              className="text-Grey-900 text-sm font-medium"
              htmlFor="government_id_card_front"
            >
              Vehicle Owner’s Front-view of Government Issued ID Card
            </label>

            <input
              id="government_id_card_front_input"
              type="file"
              accept="image/jpg, image/jpeg, image/png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("government_id_card_front", file);
                }
              }}
            />

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("government_id_card_front_input")
                  ?.click()
              }
              className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-lg border p-1"
            >
              <div className="flex-start bg-Grey-50 border-Grey-50 gap-2 rounded-lg border px-4 py-1.5 text-sm font-medium">
                <Upload />
                <span>Upload Files</span>
              </div>

              <span className="text-Grey-300 text-sm font-normal md:text-base">
                {watch("government_id_card_front")
                  ? watch("government_id_card_front")?.name
                  : "or drop file"}
              </span>
            </button>

            {errors.government_id_card_front && (
              <p className="text-xs text-red-500">
                {String(errors.government_id_card_front?.message || "")}
              </p>
            )}
          </div>

          <div className="col-start my-6 w-full gap-2">
            <label
              className="text-Grey-900 text-sm font-medium"
              htmlFor="government_id_card_back"
            >
              Vehicle Owner’s Back-view of Government Issued ID Card
            </label>

            <input
              id="government_id_card_back_input"
              type="file"
              accept="image/jpg, image/jpeg, image/png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("government_id_card_back", file);
                }
              }}
            />

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("government_id_card_back_input")
                  ?.click()
              }
              className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-lg border p-1"
            >
              <div className="flex-start bg-Grey-50 border-Grey-50 gap-2 rounded-lg border px-4 py-1.5 text-sm font-medium">
                <Upload />
                <span>Upload Files</span>
              </div>

              <span className="text-Grey-300 text-sm font-normal md:text-base">
                {watch("government_id_card_back")
                  ? watch("government_id_card_back")?.name
                  : "or drop file"}
              </span>
            </button>

            {errors.government_id_card_back && (
              <p className="text-xs text-red-500">
                {String(errors.government_id_card_back?.message || "")}
              </p>
            )}
          </div>

          <div className="col-start my-6 w-full gap-2">
            <label
              className="text-Grey-900 text-sm font-medium"
              htmlFor="letter_of_authorization"
            >
              Vehicle Owner’s letter of Authorization / Consent to the use
              (applicable only if you are not the registered owner of the
              vehicle)
            </label>

            <input
              id="letter_of_authorization_input"
              type="file"
              accept="image/jpg, image/jpeg, image/png"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("letter_of_authorization", file);
                }
              }}
            />

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("letter_of_authorization_input")
                  ?.click()
              }
              className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-lg border p-1"
            >
              <div className="flex-start bg-Grey-50 border-Grey-50 gap-2 rounded-lg border px-4 py-1.5 text-sm font-medium">
                <Upload />
                <span>Upload Files</span>
              </div>

              <span className="text-Grey-300 text-sm font-normal md:text-base">
                {watch("letter_of_authorization")
                  ? watch("letter_of_authorization")?.name
                  : "or drop file"}
              </span>
            </button>

            {errors.letter_of_authorization && (
              <p className="text-xs text-red-500">
                {String(errors.letter_of_authorization.message ?? "")}
              </p>
            )}
          </div>

          <SubmitButton
            disabled={isSubmitting}
            isSubmitting={isSubmitting}
            className="bg-Grey-900! hover:bg-Grey-90! w-full"
          >
            Send Invite
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
