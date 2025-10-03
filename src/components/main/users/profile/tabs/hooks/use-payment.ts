import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaymentSchema, PaymentSchemaType } from "../../schemas";

export default function usePayment() {
  const { register, handleSubmit, formState, reset, control, watch } =
    useForm<PaymentSchemaType>({
      resolver: zodResolver(PaymentSchema),
      defaultValues: {
        paypalEmail: "",
        cardNumber: "",
        expirationDate: "",
        cvv: "",
        cardHolderName: "",
        address: "",
        city: "",
        country: "",
        state: "",
        zipCode: "",
      },
    });

  const onSubmit = async (data: PaymentSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      showToast("Payment details updated successfully!");
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Something went wrong",
        "error",
      );
    } finally {
      // Optionally reset the form or parts of it
      // reset();
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    watch,
  };
}
