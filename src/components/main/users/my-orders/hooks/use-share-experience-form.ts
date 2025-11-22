import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ShareExperienceSchema, ShareExperienceSchemaType } from "../schemas";
import { useState } from "react";
import { showToast } from "@/lib/toast";

export default function useShareExperienceForm({ id }: { id: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState<"confirm" | "rate" | "tip" | "success">(
    "confirm",
  );

  const { register, handleSubmit, formState, reset, control } =
    useForm<ShareExperienceSchemaType>({
      resolver: zodResolver(ShareExperienceSchema),
      defaultValues: {
        rating: 0,
        comments: "",
      },
    });

  const onSubmit = async (data: ShareExperienceSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (!id) {
      showToast("Trip ID is missing.", "error");
      return;
    }

    try {
      showToast("Thanks for the Review!");
      setStep("tip");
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
    setStep,
    step,
  };
}
