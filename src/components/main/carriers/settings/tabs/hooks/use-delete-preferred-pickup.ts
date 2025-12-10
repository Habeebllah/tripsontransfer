import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleError, handleSuccess } from "@/helpers/status";
import {
  deletePreferredPickupAreaAction,
} from "@/lib/actions/carrier.action";
import { z } from "zod/v3";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const deleteFormSchema = z.object({
  id: z.string().min(1, "Vehicle ID is required"),
});

type DeleteFormValues = z.infer<typeof deleteFormSchema>;

export const useDeletePreferredPickup = ({ id }: { id: string }) => {
  const { refresh } = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const { control, handleSubmit, formState } = useForm<DeleteFormValues>({
    resolver: zodResolver(deleteFormSchema),
    defaultValues: {
      id: String(id),
    },
  });

  const onSubmit = async (data: DeleteFormValues) => {
    try {
      const rsp = await deletePreferredPickupAreaAction(data.id);
      if (rsp?.error) {
        handleError("Something when wrong");
      } else {
        handleSuccess("Preferred Pickup Area Deleted Successfully");
        setOpenModal(false);
        refresh();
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
