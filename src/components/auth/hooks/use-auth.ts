import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthSchema, AuthSchemaType } from "../schemas";
import { handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function useAuth() {
  const [step, setStep] = useState<AuthOption>("choose");
  const { push } = useRouter();
  const { register, handleSubmit, formState, watch, reset, control } =
    useForm<AuthSchemaType>({
      resolver: zodResolver(AuthSchema),
      defaultValues: {
        email: "",
        phoneNumber: "",
        otp: "",
      },
    });

  const email = watch("email");
  const phoneNumber = watch("phoneNumber");

  const onSubmit = handleSubmit(async (data) => {
    console.log("🚀 ~ useAuth ~ data:", data);

    try {
      handleSuccess("Registered Successfully", push, "?authenticated=true");
      setStep("choose");
    } catch (error) {
      console.log("Something went wrong", error);
    }
  });

  return {
    register,
    onSubmit,
    formState,
    setStep,
    step,
    email,
    phoneNumber,
    reset,
    control,
  };
}
