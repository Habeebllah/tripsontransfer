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

export default function NoShowProofAction({}: { id: string }) {
  const {
    formState: { errors, isSubmitting },
    onSubmit,
    proofPhotos,
    handlePhotoUpload,
    handleRemovePhoto,
    showModal,
    setShowModal,
  } = usePassengerNoShowProofForm();
  console.log("🚀 ~ NoShowProofAction ~ errors:", errors);

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger asChild>
        <BaseButton
          onClick={() => setShowModal(true)}
          className="!text-Red-100 border-Red-50 border !bg-white"
        >
          Passenger no-show
        </BaseButton>
      </DialogTrigger>
      <DialogContent className="p-0 sm:max-w-[425px]">
        <DialogHeader className="borde-Grey-100 w-full border-b p-4">
          <DialogTitle>Passenger’s “no-show” proofs</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="col-start w-full gap-5 px-5 pb-8">
          <p className="text-sm font-normal md:text-base">
            Please attach a photo of waiting at the agree ride start point,
            holding a name plate (if a passenger specified meeting with a name
            plate), as well as parking ticket photo and other evidence,
            according to the License Contract. clause 6.
          </p>

          <div className="flex flex-wrap gap-3 overflow-x-auto">
            {proofPhotos.map((photo, index) => (
              <div
                key={index}
                className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50"
              >
                <Image
                  src={photo}
                  alt={`Proof photo ${index + 1}`}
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
          <label
            htmlFor="proofPhotoUpload"
            className="bg-Grey-10 border-Grey-100 flex-start h-12 w-full cursor-pointer gap-2 rounded-xl border px-4 text-sm font-normal"
          >
            <ImageUp /> <span>Add photo or image</span>
            <input
              id="proofPhotoUpload"
              type="file"
              multiple
              className="hidden"
              onChange={handlePhotoUpload}
              accept="image/*"
            />
          </label>
          {errors.proofPhotos && (
            <p className="text-sm text-red-600">{errors.proofPhotos.message}</p>
          )}
          <SubmitButton
            isSubmitting={isSubmitting}
            className="!bg-Grey-900 hover:!bg-Grey-90"
          >
            Send
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
