"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import StarRatingField from "@/components/ui/form/star-rating-field";
import TextareaField from "@/components/ui/form/textarea-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import useShareExperienceForm from "../hooks/use-share-experience-form";
import { Controller } from "react-hook-form";

export default function InProgressModal({ id }: { id: string }) {
  const {
    formState,
    onSubmit,
    isModalOpen,
    register,
    setIsModalOpen,
    control,
  } = useShareExperienceForm({ id });
  const { isSubmitting } = formState;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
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
        <DialogTrigger asChild>
          <BaseButton className="px-6 !py-3 md:!w-fit">Confirm</BaseButton>
        </DialogTrigger>
      </div>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Confirm final stop
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={onSubmit}
          className="w-full space-y-4 px-4 pb-4 text-sm"
        >
          <Controller
            control={control}
            name="rating"
            render={({ field }) => (
              <StarRatingField
                label="Share your experience"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <TextareaField
            label=""
            placeholder="Add your comments (optional)..."
            inputClassName="h-[100px] bg-white"
            {...register("comments")}
          />
          <div className="flex-between w-full gap-4">
            <DialogClose className="border-Grey-100 text-Grey-900 w-full rounded-xl border py-3 text-sm font-medium">
              No, Dispute
            </DialogClose>
            <SubmitButton
              isSubmitting={isSubmitting}
              className="!bg-Blue-600 !min-h-10 !py-3 !text-white"
            >
              Yes, Confirm
            </SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
