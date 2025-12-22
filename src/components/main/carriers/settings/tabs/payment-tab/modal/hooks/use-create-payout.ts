import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import { PayoutSchema, PayoutInput } from "../schema";
import { handleSuccess } from "@/helpers/status";
import { createPayoutAction } from "@/lib/actions/payout.action";

export default function useCreatePayout({ onClose }: { onClose: () => void }) {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<PayoutInput>({
      resolver: zodResolver(PayoutSchema),
      defaultValues: {
        payout_method: "PayPal",
        payout_account: "",
        currency: undefined,
        earnings_ids: undefined,
      },
    });

  const onSubmit = async (data: PayoutInput) => {
    console.log("🚀 ~ onSubmit ~ data:", data)
    try {
      const payload: CreatePayoutPayload = {
        payout_method: data.payout_method,
        payout_account: data.payout_account,
        currency: data.currency as CurrencyCode,
        earnings_ids: data.earnings_ids,
      };

      const response = await createPayoutAction(payload);

      if (response?.error) {
        showToast(response.message || "Failed to create payout", "error");
        return;
      }

      reset();
      handleSuccess(response.message || "Payout request created successfully!");
      onClose();
    } catch (error: unknown) {
      let message = "Something went wrong";
      if (error instanceof Error) {
        message = error.message;
      }
      showToast(message, "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    setValue,
    watch,
  };
}
