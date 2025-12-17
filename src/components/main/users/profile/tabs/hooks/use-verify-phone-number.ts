import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleError, handleSuccess } from "@/helpers/status";
import { useState } from "react";
import { VerifyPhoneSchema, VerifyPhoneSchemaType } from "../../schemas";
import { verifyPhoneNumberAction } from "@/lib/actions/auth.action";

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
    if (!phone) return;

    try {
      const rsp = await verifyPhoneNumberAction({
        phone,
        otp: data.otp,
      });
      if (rsp?.error) {
        handleError(rsp?.message);
        reset();
      } else {
        setOpenModal(false);
        handleSuccess("Verified Successfully");
      }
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
    reset,
  };
}
