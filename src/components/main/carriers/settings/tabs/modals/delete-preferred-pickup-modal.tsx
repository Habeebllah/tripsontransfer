"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { useDeletePreferredPickup } from "../hooks/use-delete-preferred-pickup";

export default function DeletePreferredPickUpModal({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const { onSubmit, formState, openModal, setOpenModal } =
    useDeletePreferredPickup({
      id,
    });
  const { isSubmitting } = formState;

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger onClick={() => setOpenModal(true)}>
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
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto py-10 sm:max-w-[425px]"
      >
        <DialogHeader className="items-center gap-6 text-center">
          <Trash2 className="text-Red-100 size-9" />
          <DialogTitle className="text-center!">
            Are you sure you want to delete <b>&quot;{name}&quot;</b>?
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="col-start w-full gap-6">
          <div className="flex w-full items-center justify-center gap-2 pt-6">
            <DialogClose asChild>
              <Button type="button" className="h-12 w-2/4" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <SubmitButton
              isSubmitting={isSubmitting}
              className="bg-Red-100! hover:bg-Red-100/50! w-full"
            >
              Yes, Delete
            </SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
