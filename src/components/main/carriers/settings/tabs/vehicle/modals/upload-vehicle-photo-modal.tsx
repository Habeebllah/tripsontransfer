import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ImageIcon, PlusIcon, TrashIcon } from "lucide-react";
import { useState } from "react";
import { useVehiclePhotos } from "../hooks/use-vehicle-photos";
import Image from "next/image";
import BaseButton from "@/components/ui/buttons/base-button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { cn } from "@/lib/utils";

export default function UploadVehiclePhotoModal({ id }: { id: string }) {
  const [showRequirements, setShowRequirements] = useState(true);
  const {
    onSubmit,
    photos,
    handleAddPhoto,
    handleRemovePhoto,
    formState,
    handleSetPrimary,
  } = useVehiclePhotos({ id });
  const { isSubmitting } = formState;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];
    handleAddPhoto(file);
  };

  return (
    <Dialog>
      <DialogTrigger className="cursor-pointer">
        <span className="bg-Grey-50 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium">
          <PlusIcon /> Add
        </span>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
      >
        {showRequirements ? (
          <div className="p-4">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-xl font-bold">
                Photo requirement
              </DialogTitle>
              <DialogClose className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none">
                <TrashIcon className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </DialogClose>
            </DialogHeader>
            <ul className="list-decimal space-y-2 pl-5 text-sm text-gray-700">
              <li>
                The photo is of the actual vehicle and matches specified vehicle
                details
              </li>
              <li>No company name or phone number</li>
              <li>
                No screenshots, ads logos, watermarks graphics or captions
              </li>
              <li>No people in the photo</li>
            </ul>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-700">
              <li>Verification takes up to 2 days</li>
              <li>You can add only 6 photos</li>
              <li>The registration number plate must be boldly showing</li>
            </ul>
            <BaseButton
              onClick={() => setShowRequirements(false)}
              className="bg-Grey-900! hover:bg-Grey-90! mt-6 w-full"
            >
              I understand
            </BaseButton>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            encType="multipart/form-data"
            className="p-4"
          >
            <DialogHeader className="mb-2 flex-row items-center justify-between">
              <DialogTitle className="text-xl font-bold">
                Add Vehicle
              </DialogTitle>
              <SubmitButton
                isSubmitting={isSubmitting}
                className="bg-Grey-900! hover:bg-Grey-90! w-fit! px-4! py-2!"
              >
                Done
              </SubmitButton>
            </DialogHeader>
            <div className="mb-4 border-b border-dashed"></div>

            {photos.length === 0 ? (
              <EmptyUI content="No photo added" iconSource="/svgs/upload.svg" />
            ) : (
              <div className="grid w-full grid-cols-1 gap-4">
                {photos.map((photo, index) => (
                  <div
                    key={index}
                    className="group border-Grey-100 relative flex w-full items-start justify-between rounded-lg border py-2 pr-4 pl-2"
                  >
                    <Image
                      src={
                        photo.file
                          ? URL.createObjectURL(photo.file)
                          : "/svgs/no-ride.svg"
                      }
                      alt={`Vehicle Photo ${index + 1}`}
                      width={100}
                      height={100}
                      objectFit="cover"
                      className="rounded-md"
                    />
                    <div className="flex h-full flex-col items-end justify-between">
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(index)}
                        className="rounded-full bg-red-500 p-1 text-white"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(index)}
                        className={cn(
                          "rounded-md px-2 py-1 text-xs",
                          photo.is_primary
                            ? "bg-green-600 text-white"
                            : "bg-gray-300",
                        )}
                      >
                        {photo.is_primary ? "Primary" : "Set as Primary"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <label
              htmlFor="upload-photo-input"
              className="bg-Grey-900 hover:bg-Grey-90 mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-medium text-white"
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="upload-photo-input"
              />
              <ImageIcon className="size-5" />
              <span>Add Photos</span>
            </label>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
