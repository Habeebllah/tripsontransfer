"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useCancelTripAction from "../hooks/use-cancel-trip-action";
import SubmitButton from "@/components/ui/buttons/submit-button";
import SelectField from "@/components/ui/form/select-field";
import { Controller } from "react-hook-form";
import { CARRIERCANCELLATIONOPTIONS } from "@/mocks/constants";
import RenderSelectDesciption from "@/components/ui/widgets/render-select-desciption";

export default function CancelTripAction({
  id,
  showDescription = true,
}: {
  id: string;
  showDescription?: boolean;
}) {
  const { onSubmit, formState, isModalOpen, setIsModalOpen, control, reset } =
    useCancelTripAction({ id });
  const { isSubmitting } = formState;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger className="border-Grey-100 flex-center text-Red-100 w-full gap-3 rounded-xl border bg-white px-3 py-3 text-xs font-medium sm:px-5 sm:text-sm">
        Cancel this trip
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Cancel trip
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
                className="text-Grey-900! bg-Grey-10 border-Grey-100 mt-2 h-10! w-full rounded-lg border px-4"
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
          {showDescription && (
            <p className="text-Grey-700 text-sm font-normal">
              Your refund status will be communicated via mail. If you need
              further assistance, contact support.
            </p>
          )}
          <div className="flex-between w-full gap-4">
            <DialogClose
              onClick={() => reset()}
              className="border-Grey-100 text-Grey-900 w-full rounded-xl border py-3 text-sm font-medium"
            >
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
