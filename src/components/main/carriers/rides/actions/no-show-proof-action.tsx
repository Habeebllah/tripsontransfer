"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { ImageUp, Trash2 } from "lucide-react";
import { usePassengerNoShowProofForm } from "../no-show-proof/hooks/use-passenger-no-show-proof-form";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { formatDateWithoutTime } from "@/helpers/date";
import { PassengerNoShowProofFormValues } from "../no-show-proof/schema";

export default function NoShowProofAction({ data }: { data: DriverOffer }) {
  const {
    register,
    formState: { errors, isSubmitting },
    onSubmit,
    handleFileChange,
    handleRemoveFile,
    showModal,
    setShowModal,
    step,
    setStep,
    trigger,
    watch,
  } = usePassengerNoShowProofForm({ data });

  const handleContinue = async () => {
    const isValid = await trigger(["arrival_time", "waiting_duration_minutes"]);
    if (isValid) {
      setStep(2);
    }
  };

  const multipleAttempts = watch("multiple_phone_attempts");

  const renderFileInput = (
    field: keyof PassengerNoShowProofFormValues,
    label: string,
    required = true,
  ) => {
    const value = watch(field) as string;
    return (
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold">
          {label} {required && <span className="text-red-500">*</span>}
        </span>
        {value ? (
          <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50">
            {value.startsWith("data:video") ? (
              <video src={value} controls className="h-full w-full" />
            ) : (
              <Image
                src={value}
                alt={`${label} preview`}
                className="h-full w-full object-contain"
                fill
              />
            )}
            <button
              type="button"
              className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-white shadow-sm"
              onClick={() => handleRemoveFile(field)}
            >
              <Trash2 size={16} color={"#DF1C41"} />
            </button>
          </div>
        ) : (
          <label className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 text-sm hover:bg-gray-100">
            <ImageUp size={18} /> <span>Upload (Max 2MB)</span>
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange(field)}
              accept="image/*,video/*"
            />
          </label>
        )}
        {errors[field] && (
          <p className="text-xs text-red-600">{errors[field]?.message}</p>
        )}
      </div>
    );
  };

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger asChild>
        <BaseButton
          onClick={() => setShowModal(true)}
          className="text-Red-100! border-Red-50 border bg-white!"
        >
          Passenger no-show
        </BaseButton>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-[600px]"
      >
        <DialogHeader className="borde-Grey-100 w-full border-b p-4">
          <DialogTitle>
            Passenger No-Show Proof (Official Driver Statement)
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={onSubmit}
          encType="multipart/form-data"
          className="col-start w-full gap-5 px-5 pb-8"
        >
          {step === 1 && (
            <div className="flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-gray-100 bg-gray-50 p-4">
                <p>
                  <strong>Platform:</strong> GetTranzport.com
                </p>
                <p>
                  <strong>Trip ID:</strong> {data?.request_book_id || "N/A"}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {data?.pickup_date
                    ? formatDateWithoutTime(data.pickup_date)
                    : "N/A"}
                </p>
                <p>
                  <strong>Scheduled Pickup:</strong>{" "}
                  {data?.pickup_time || "N/A"}
                </p>
                <p className="col-span-2">
                  <strong>Location:</strong>{" "}
                  {(data?.pickup ?? data?.pickup_address) || "N/A"}
                </p>

                <div className="col-span-2 mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-semibold">Actual Arrival Time</span>
                    <input
                      type="time"
                      {...register("arrival_time", {
                        required: "Arrival time is required",
                      })}
                      className="cursor-pointer rounded-md border border-gray-300 p-2 text-sm"
                    />
                    {errors.arrival_time && (
                      <span className="text-xs text-red-500">
                        {errors.arrival_time.message}
                      </span>
                    )}
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-semibold">
                      Total Waiting Time (min)
                    </span>
                    <input
                      type="number"
                      {...register("waiting_duration_minutes", {
                        required: "Waiting time is required",
                        min: 0,
                      })}
                      className="rounded-md border border-gray-300 p-2 text-sm"
                      min={0}
                    />
                    {errors.waiting_duration_minutes && (
                      <span className="text-xs text-red-500">
                        {errors.waiting_duration_minutes.message}
                      </span>
                    )}
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold underline">
                  Statement of Events:
                </h4>
                <p className="text-gray-700">
                  I arrived at the designated pickup location before the
                  scheduled pickup time and remained present throughout and
                  beyond the required grace period as defined by GetTranzport’s
                  service standards.
                </p>
              </div>

              <BaseButton
                type="button"
                onClick={handleContinue}
                className="bg-Grey-900 hover:bg-Grey-800 mt-4 w-full text-white"
              >
                Continue
              </BaseButton>
            </div>
          )}

          {step === 2 && (
            <div className="flex w-full flex-col gap-5">
              <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                <h4 className="font-semibold">During this waiting period:</h4>
                <div className="flex flex-col gap-2">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      {...register("multiple_phone_attempts")}
                      className="h-4 w-4 rounded border-gray-300"
                      required
                    />
                    <span>I made multiple phone call attempts <span className="text-red-500">*</span></span>
                  </label>
                  {multipleAttempts && (
                    <label className="ml-6 flex items-center gap-2">
                      <span className="text-xs text-gray-500">Count:</span>
                      <input
                        type="number"
                        {...register("phone_attempts_count")}
                        className="w-16 rounded border border-gray-300 p-1 text-xs"
                        min={1}
                      />
                    </label>
                  )}
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      {...register("sent_inapp_message")}
                      className="h-4 w-4 rounded border-gray-300"
                      required
                    />
                    <span>I sent in-app messages <span className="text-red-500">*</span></span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      {...register("physically_present")}
                      className="h-4 w-4 rounded border-gray-300"
                      required
                    />
                    <span>
                      I remained physically present at the pickup point <span className="text-red-500">*</span>
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      {...register("no_response_from_passenger")}
                      className="h-4 w-4 rounded border-gray-300"
                      required
                    />
                    <span>
                      The passenger did not arrive and did not respond <span className="text-red-500">*</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="w-full space-y-3">
                <h4 className="font-semibold">Driver Declaration</h4>
                <p className="text-xs text-gray-500">
                  This no-show report is accurate, truthful, and compliant with
                  GetTranzport policies.
                </p>
                <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="col-start w-full gap-1">
                    <input
                      placeholder="Driver's Name"
                      {...register("driver_name")}
                      readOnly
                      className="w-full rounded-md border border-gray-300 bg-gray-100 p-2 text-sm"
                    />
                    {errors.driver_name && (
                      <span className="text-xs text-red-500">
                        {errors.driver_name.message}
                      </span>
                    )}
                  </div>
                  <div className="col-start w-full gap-1">
                    <input
                      placeholder="Driver ID"
                      {...register("driver_license_id")}
                      readOnly
                      className="w-full rounded-md border border-gray-300 p-2 text-sm"
                    />
                    {errors.driver_license_id && (
                      <span className="text-xs text-red-500">
                        {errors.driver_license_id.message}
                      </span>
                    )}
                  </div>
                  <div className="col-start w-full gap-1">
                    <input
                      placeholder="Vehicle Plate"
                      {...register("vehicle_plate")}
                      className="w-full rounded-md border border-gray-300 p-2 text-sm"
                    />
                    {errors.vehicle_plate && (
                      <span className="text-xs text-red-500">
                        {errors.vehicle_plate.message}
                      </span>
                    )}
                  </div>
                  <input
                    placeholder="Vehicle Name (Optional)"
                    {...register("vehicle_name")}
                    readOnly
                    className="h-10 w-full rounded-md border border-gray-300 bg-gray-100 p-2 text-sm"
                  />
                </div>
                <textarea
                  placeholder="Additional Notes..."
                  {...register("additional_notes")}
                  className="h-20 w-full rounded-md border border-gray-300 p-2 text-sm"
                />
              </div>

              <div className="space-y-2">
                <h4 className="flex-start gap-2 font-semibold">
                  📸 Photo & Screenshot Proofs
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {renderFileInput("arrival_proof", "Arrival Proof")}
                  {renderFileInput("waiting_proof", "Waiting Proof")}
                  {renderFileInput(
                    "communication_proof",
                    "Communication Proof",
                  )}
                  {renderFileInput("location_proof", "Location Proof")}
                  {renderFileInput(
                    "additional_proof",
                    "Additional Proof (Optional)",
                    false,
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <BaseButton
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-Grey-900! border border-gray-300 bg-white hover:bg-gray-50"
                >
                  Back
                </BaseButton>
                <SubmitButton
                  isSubmitting={isSubmitting}
                  className="bg-Grey-900! hover:bg-Grey-90!"
                >
                  Submit Report
                </SubmitButton>
              </div>
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
