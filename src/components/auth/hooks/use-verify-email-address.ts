import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OtpVerificationSchema, OtpVerificationSchemaType } from "../schemas";
import { verifyEmailAction } from "@/lib/actions/auth.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { useAuthentication } from "@/context/authenticaion-context";
import { useRouter } from "next/navigation";

export default function useVerifyEmailAddress(
  email: string,
  phoneNumber: string,
  onSuccess: () => void,
) {
  const { closeAuthModal } = useAuthentication();
  const { push } = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OtpVerificationSchemaType>({
    resolver: zodResolver(OtpVerificationSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onOtpSubmit = handleSubmit(async (data) => {
    try {
      const rsp = await verifyEmailAction({ otp: data.otp });
      if (rsp?.error) {
        handleError(rsp?.message);
        reset();
      } else {
        closeAuthModal();
        handleSuccess("Registered Successfully", push, "/");
        onSuccess();
      }
    } catch (error) {
      console.log("Something went wrong", error);
      handleError("Something went wrong during OTP verification.");
      reset();
    }
  });

  return {
    register,
    onOtpSubmit,
    errors,
    isSubmitting,
    reset,
  };
}
