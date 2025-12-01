import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { TripActionSchema, TripActionSchemaType } from "../schemas";

export default function useCancelTripAction({ id }: { id: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { register, handleSubmit, formState, reset, control } =
    useForm<TripActionSchemaType>({
      resolver: zodResolver(TripActionSchema),
      defaultValues: {
        reason: undefined,
      },
    });

  const onSubmit = async (data: TripActionSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (!id) {
      showToast("Trip ID is missing.", "error");
      return;
    }

    try {
      showToast("Cancelled successfully!");
      setIsModalOpen(false);
    } catch (error) {
      console.log("🚀 ~ onSubmit ~ error:", error);
      showToast("Something went wrong", "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    isModalOpen,
    setIsModalOpen,
  };
}
