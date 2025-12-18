"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SubmitButton from "@/components/ui/buttons/submit-button";
import SelectField from "@/components/ui/form/select-field";
import { Controller } from "react-hook-form";
import useCancelOfferAction from "./hooks/use-cancel-offer";
import { CARRIERCANCELLATIONOPTIONS } from "@/mocks/constants";
import RenderSelectDesciption from "@/components/ui/widgets/render-select-desciption";
import { cn } from "@/lib/utils";

export default function CancelOfferAction({
  id,
  request_type,
}: {
  id: string;
  request_type: OriginalRequestType;
}) {
  const { onSubmit, formState, isModalOpen, setIsModalOpen, control } =
    useCancelOfferAction({ id, request_type });
  const { isSubmitting, errors } = formState;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger className="border-Grey-100 flex-center text-Red-100 w-fit gap-3 rounded-xl border bg-white px-3 py-3 text-xs font-medium sm:px-5 sm:text-sm">
        Cancel Offer
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Cancel offer
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={onSubmit}
          className="w-full space-y-4 px-4 pb-4 text-sm"
        >
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Reason for cancellation"
                className={cn(
                  "text-Grey-900! bg-Grey-10 border-Grey-100 mt-2 h-10! w-full rounded-lg border px-4",
                  errors.reason && "border-Red-100",
                )}
                optionClassName="!max-w-[520px]"
                placeholder="Select"
                options={CARRIERCANCELLATIONOPTIONS}
                showRenderItem={true}
                renderItem={RenderSelectDesciption}
                {...field}
                handleValue={field.onChange}
              />
            )}
          />
          <div className="flex-between w-full gap-4">
            <DialogClose className="border-Grey-100 text-Grey-900 w-full rounded-xl border py-3 text-sm font-medium">
              NO
            </DialogClose>
            <SubmitButton
              isSubmitting={isSubmitting}
              className="min-h-10! py-3!"
            >
              Yes, Cancel
            </SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
