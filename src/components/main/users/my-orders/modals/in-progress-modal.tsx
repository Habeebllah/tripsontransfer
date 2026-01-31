"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import StarRatingField from "@/components/ui/form/star-rating-field";
import TextareaField from "@/components/ui/form/textarea-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import useShareExperienceForm from "../hooks/use-share-experience-form";
import { Controller } from "react-hook-form";
import GetUserName from "@/components/main/header/get-user-name";
import ConfirmFinalStopStep from "./steps/confirm-final-stop-step";
import TipStep from "./steps/tip-step";
import SuccessTripStep from "./steps/success-trip-step";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  isDeliveryTripOffer,
  isHourlyTripOffer,
  isTripOffer,
} from "@/helpers/ride";
import { getFirstName } from "@/helpers/string";

export default function InProgressModal({ data }: { data: TripPageOffer }) {
  const searchParams = useSearchParams();
  const tipStatus = searchParams.get("tip");
  const sessionId = searchParams.get("session_id");
  const tipAmount = searchParams.get("tipAmount");
  const { push } = useRouter();

  const {
    formState,
    onSubmit,
    isModalOpen,
    register,
    setIsModalOpen,
    control,
    step,
    setStep,
    handleCompleteConfirmTrip,
    isCompletingTrip,
  } = useShareExperienceForm({ data });
  const { isSubmitting } = formState;

  const { offers } = data;
  const offer = offers[0];

  const driverInfo = isTripOffer(offer)
    ? {
        fullname: offer.driver_fullname,
        email: offer.driver_email,
        phone: offer.driver_phone,
        languages: offer.driver_languages,
      }
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.driver_info
      : null;

  const renderSteps = () => {
    switch (step) {
      case "confirm":
        return (
          <ConfirmFinalStopStep
            isCompletingTrip={isCompletingTrip}
            handleCompleteConfirmTrip={handleCompleteConfirmTrip}
          />
        );
      case "rate":
        return (
          <form onSubmit={onSubmit} className="col-center w-full gap-6 text-sm">
            <div className="col-center gap-4">
              <GetUserName
                fullName={
                  driverInfo ? getFirstName(driverInfo.fullname) : "Driver"
                }
                className="bg-Aqua-25! size-20 text-2xl"
              />
              <h2 className="text-Grey-800 text-center text-xl font-bold md:text-2xl">
                How is your trip?
              </h2>
              <p className="text-Grey-300 text-center text-sm md:text-base">
                Your feedback is very important to us, as it&apos;s the
                yardstick to improve in your ride experience all the times
              </p>
            </div>
            <Controller
              control={control}
              name="rating"
              render={({ field }) => (
                <StarRatingField
                  label=""
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <TextareaField
              label=""
              placeholder="Add your comments (optional)..."
              inputClassName="h-[100px] bg-white"
              className="w-full"
              {...register("comments")}
            />
            <SubmitButton
              isSubmitting={isSubmitting}
              className="bg-Secondary-900! min-h-10! py-3! text-white!"
            >
              Submit Review
            </SubmitButton>
          </form>
        );
      case "tip":
        return <TipStep data={data} setStep={setStep} />;
      case "success":
        return (
          <SuccessTripStep
            tipAmount={tipAmount!}
            data={data}
            sessionId={sessionId ?? ""}
            handleClose={() => {
              push("/user/my-orders");
              setIsModalOpen(false);
              setStep("confirm");
            }}
          />
        );
    }
  };

  useEffect(() => {
    if (tipStatus === "payment_success") {
      setStep("success");
    }
  }, [tipStatus, setStep]);

  return (
    <Dialog
      open={isModalOpen || tipStatus === "payment_success"}
      onOpenChange={(open) => {
        setIsModalOpen(open);
        setStep("confirm");
      }}
    >
      <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="col-start max-w-[614px] gap-2">
          <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
            Final Stop?
          </h2>
          <p className="text-Grey-400 text-sm font-normal md:text-base">
            The driver says you&apos;re at your final stop. Just tap
            &apos;confirm&apos; to complete your trip and payment.
          </p>
        </div>
        <BaseButton
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3! md:w-fit!"
        >
          Confirm
        </BaseButton>
      </div>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            {step === "confirm" && "Confirm final stop"}
          </DialogTitle>
        </DialogHeader>
        <div className="w-full px-4 pb-4">{renderSteps()}</div>
      </DialogContent>
    </Dialog>
  );
}
