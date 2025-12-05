import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";
import { deleteDriverPictureAction } from "@/lib/actions/carrier.action";
import { z } from "zod/v3";
import { useState } from "react";

export const deleteVehicleFormSchema = z.object({
  vehicleId: z.string().min(1, "Vehicle ID is required"),
});

type DeleteVehicleFormValues = z.infer<typeof deleteVehicleFormSchema>;

export const useDeleteVehiclePicture = ({ id }: { id: number }) => {
  const { push } = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const { control, handleSubmit, formState } = useForm<DeleteVehicleFormValues>(
    {
      resolver: zodResolver(deleteVehicleFormSchema),
      defaultValues: {
        vehicleId: String(id),
      },
    },
  );

  const onSubmit = async (data: DeleteVehicleFormValues) => {
    try {
      const rsp = await deleteDriverPictureAction(data.vehicleId);
      if (rsp?.error) {
        handleError(rsp?.message || "Something when wrong");
      } else {
        handleSuccess(
          "Deleted Successfully",
          push,
          "/carrier/settings?tab=vehicle",
        );
        setOpenModal(false);
      }
    } catch (error) {
      console.error("🚀 ~ onSubmit ~ error:", error);
      handleError("Something went wrong");
    }
  };

  return {
    control,
    formState,
    onSubmit: handleSubmit(onSubmit),
    openModal,
    setOpenModal,
  };
};
