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
import { useDeleteVehiclePicture } from "../hooks/use-delete-vehicle-picture";

export default function DeleteVehiclePictureModal({ id }: { id: number }) {
  const { onSubmit, formState, openModal, setOpenModal } =
    useDeleteVehiclePicture({
      id,
    });
  const { isSubmitting } = formState;

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger onClick={() => setOpenModal(true)} asChild>
        <button
          type="button"
          className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-white"
        >
          <Trash2 size={16} color={"#DF1C41"} />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto py-10 sm:max-w-[425px]"
      >
        <DialogHeader className="items-center gap-6 text-center">
          <Trash2 className="text-Red-100 size-9" />
          <DialogTitle className="text-center">
            Are you sure you want to delete this vehicle photo?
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
              Delete Photo
            </SubmitButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
