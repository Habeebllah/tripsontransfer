import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ShareExperienceSchema, ShareExperienceSchemaType } from "../schemas";
import { useState } from "react";
import { showToast } from "@/lib/toast";
import { tripFeedbackRequestAction } from "@/lib/actions/ride-status.action";
import { handleError, handleSuccess } from "@/helpers/status";

export default function useShareExperienceForm({
  data,
}: {
  data: TripPageOffer;
}) {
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

  const onSubmit = async (payload: ShareExperienceSchemaType) => {
    if (!data.id) {
      showToast("Trip ID is missing.", "error");
      return;
    }

    try {
      const rsp = await tripFeedbackRequestAction(String(data.id), {
        request_type: data.request_type,
        overall_rating: payload.rating,
        comment: payload.comments ?? "",
      });
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message);
        setStep("tip");
      }
    } catch {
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
