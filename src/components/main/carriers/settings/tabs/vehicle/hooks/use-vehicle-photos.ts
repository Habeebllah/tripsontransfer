import { useForm } from "react-hook-form";
import {
  carrierVehiclePictureSchema,
  CarrierVehiclePictureSchemaType,
} from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { createVehiclePicturesAction } from "@/lib/actions/carrier.action";
import { showToast } from "@/lib/toast";
import { handleError } from "@/helpers/status";
import { useState } from "react";

type PhotoItem = {
  file: File;
  is_primary: boolean;
};

export const useVehiclePhotos = ({ id }: { id: string }) => {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);

  const { register, handleSubmit, formState, control, setValue, watch } =
    useForm<CarrierVehiclePictureSchemaType>({
      resolver: zodResolver(carrierVehiclePictureSchema),
      defaultValues: {
        picture: undefined,
        is_primary: false,
      },
    });

  const carPicture = watch("picture");
  const isPrimary = watch("is_primary");

  /** Add photo */
  const handleAddPhoto = (file: File) => {
    setPhotos((prev) => {
      if (prev.length >= 6) return prev;

      return [...prev, { file, is_primary: false }];
    });
  };

  /** Remove photo */
  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => {
      const updated = prev.filter((_, i) => i !== index);

      // If the removed one was primary → set first item as primary
      if (!updated.some((p) => p.is_primary) && updated.length > 0) {
        updated[0].is_primary = true;
      }

      return updated;
    });
  };

  /** Set a photo as primary */
  const handleSetPrimary = (index: number) => {
    setPhotos((prev) => {
      const clicked = prev[index];

      // If they're clicking the already-primary → turn it OFF
      if (clicked.is_primary) {
        return prev.map((p) => ({
          ...p,
          is_primary: false,
        }));
      }

      // Otherwise → set only this photo to primary
      return prev.map((p, i) => ({
        ...p,
        is_primary: i === index,
      }));
    });
  };

  const onSubmit = async () => {
    try {
      for (const photo of photos) {
        const formData = new FormData();
        formData.append("picture", photo.file);
        formData.append("is_primary", String(photo.is_primary));

        const rsp = await createVehiclePicturesAction(id, formData);

        if (rsp.error) {
          showToast(rsp.message, "error");
          return;
        }
      }
    } catch (error) {
      console.log(error);
      handleError("Something went wrong");
    }
  };

  return {
    control,
    formState,
    setValue,
    watch,
    onSubmit: handleSubmit(onSubmit),
    register,
    carPicture,
    isPrimary,
    photos,
    handleAddPhoto,
    handleRemovePhoto,
    handleSetPrimary,
  };
};
