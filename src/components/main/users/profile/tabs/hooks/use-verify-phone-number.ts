import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleError, handleSuccess } from "@/helpers/status";
import { useState } from "react";
import { VerifyPhoneSchema, VerifyPhoneSchemaType } from "../../schemas";

export default function useVerifyPhoneNumber(phone: string) {
  const [openModal, setOpenModal] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<VerifyPhoneSchemaType>({
    resolver: zodResolver(VerifyPhoneSchema),
    defaultValues: {
      phone,
      otp: "",
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    console.log("🚀 ~ useVerifyPhoneNumber ~ data:", data);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setOpenModal(false);
      handleSuccess("Verified Successfully");
    } catch (error) {
      console.log("Something went wrong", error);
      handleError("Something went wrong");
      reset();
    }
  });

  return {
    register,
    onSubmit,
    errors,
    isSubmitting,
    openModal,
    setOpenModal,
    reset
  };
}
