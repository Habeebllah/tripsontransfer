import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { OfferActionSchema, OfferActionSchemaType } from "../schema";
import { cancelTripRequestAction } from "@/lib/actions/carrier.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";

export default function useCancelOfferAction({
  id,
  request_type,
}: {
  id: string;
  request_type: OriginalRequestType;
}) {
  const { back, refresh } = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { register, handleSubmit, formState, reset, control } =
    useForm<OfferActionSchemaType>({
      resolver: zodResolver(OfferActionSchema),
      defaultValues: {
        reason: undefined,
      },
    });

  const onSubmit = async (data: OfferActionSchemaType) => {
    if (!id) {
      showToast("Offer ID is missing.", "error");
      return;
    }

    try {
      const rsp = await cancelTripRequestAction(id, {
        request_type: request_type,
        reason: data.reason,
      });
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, back);
        setIsModalOpen(false);
        refresh();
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
  };
}
