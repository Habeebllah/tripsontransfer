import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import { PayoutSchema, PayoutInput } from "../schema";
import {
  createPaypayPaymentMethodAction,
  createPayoneerPaymentMethodAction,
} from "@/lib/actions/payout.action";
import { useRouter } from "next/navigation";
export default function useCreatePayout({ onClose }: { onClose: () => void }) {
  const { refresh } = useRouter();
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<PayoutInput>({
      resolver: zodResolver(PayoutSchema),
      defaultValues: {
        payout_method: "paypal",
        payout_account: "",
        currency: undefined,
        earnings_ids: undefined,
      },
    });

  const onSubmit = async (data: PayoutInput) => {
    try {
      let response;

      if (data.payout_method === "paypal") {
        const payload: AddPaypalAccountPayload = {
          paypal_email: data.payout_account,
        };
        response = await createPaypayPaymentMethodAction(payload);

        if (response?.error) {
          showToast(
            response.message || "Failed to save PayPal details",
            "error",
          );
          return;
        }
        showToast(
          response.message || "PayPal details saved successfully!",
          "success",
        );
      } else if (data.payout_method === "payoneer") {
        const payload: AddPayoneerAccountPayload = {
          payoneer_account: data.payout_account,
        };
        response = await createPayoneerPaymentMethodAction(payload);
        if (response?.error) {
          showToast(
            response.message || "Failed to save Payoneer details",
            "error",
          );
          return;
        }
        showToast(
          response.message || "Payoneer details saved successfully!",
          "success",
        );
      } else {
        showToast("Invalid payout method selected", "error");
        return;
      }

      if (response?.error) {
        showToast(
          response.message || "Failed to save payment details",
          "error",
        );

        return;
      }
      refresh();
      reset();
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
