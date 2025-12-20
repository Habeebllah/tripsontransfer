import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ShareExperienceSchema, ShareExperienceSchemaType } from "../schemas";
import { useState } from "react";
import { showToast } from "@/lib/toast";
import {
  passengerConfirmCompletedTripRequestAction,
  tripFeedbackRequestAction,
} from "@/lib/actions/ride-status.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";

export default function useShareExperienceForm({
  data,
}: {
  data: TripPageOffer;
}) {
  const { refresh } = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCompletingTrip, setIsCompletingTrip] = useState(false);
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

  // const handleCompleteTrip = async () => {
  //   if (!data.id) {
  //     showToast("Trip ID is missing.", "error");
  //     return;
  //   }

  //   try {
  //     setIsCompletingTrip(true);
  //     const rsp = await completeTripRequestAction(String(data.id), {
  //       request_type: data.request_type,
  //     });
  //     if (rsp?.error) {
  //       handleError(rsp?.message);
  //     } else {
  //       handleSuccess(rsp.message);
  //       setStep("rate");
  //       refresh();
  //     }
  //   } catch {
  //     showToast("Something went wrong", "error");
  //   } finally {
  //     setIsCompletingTrip(false);
  //   }
  // };

  const handleCompleteConfirmTrip = async () => {
    if (!data.id) {
      showToast("Trip ID is missing.", "error");
      return;
    }

    try {
      setIsCompletingTrip(true);
      const rsp = await passengerConfirmCompletedTripRequestAction(
        String(data.id),
        {
          request_type: data.request_type,
        },
      );
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message);
        setStep("rate");
        refresh();
      }
    } catch {
      showToast("Something went wrong", "error");
    } finally {
      setIsCompletingTrip(false);
    }
  };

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
    handleCompleteConfirmTrip,
    isCompletingTrip,
  };
}
