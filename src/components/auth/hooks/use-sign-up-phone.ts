import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PhoneSignUpSchema, PhoneSignUpSchemaType } from "../schemas";
import { loginRegisterPhoneAction } from "@/lib/actions/auth.action";
import { handleError } from "@/helpers/status";

export default function useSignUpPhone(onSuccess: () => void) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    control,
  } = useForm<PhoneSignUpSchemaType>({
    resolver: zodResolver(PhoneSignUpSchema),
    defaultValues: {
      phoneNumber: "",
    },
  });

  const phoneNumber = watch("phoneNumber");

  const handlePhoneSignUp = handleSubmit(async (data) => {
    
    const rsp = await loginRegisterPhoneAction({ phone: data.phoneNumber ?? "" });
    if (rsp?.error) {
      handleError(rsp?.message);
    } else {
      onSuccess();
    }
    console.log("Phone sign up data:", data);
    onSuccess();
  });

  return {
    register,
    handlePhoneSignUp,
    errors,
    phoneNumber,
    isSubmitting,
    control,
  };
}
