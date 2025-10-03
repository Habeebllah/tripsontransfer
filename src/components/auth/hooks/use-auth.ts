import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EnterOTPSchema, EnterOTPSchemaType } from "../schemas";
import { handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function useAuth() {
  const [step, setStep] = useState<"choose" | "verify">("choose");
  const { push } = useRouter();
  const { register, handleSubmit, formState, watch } =
    useForm<EnterOTPSchemaType>({
      resolver: zodResolver(EnterOTPSchema),
      defaultValues: {
        email: "johndoe@gmail.com",
        otp: "",
      },
    });

  const email = watch("email");

  const onSubmit = handleSubmit(async (data) => {
    console.log("🚀 ~ useAuth ~ data:", data);

    try {
      handleSuccess("Registered Successfully", push, "/?authenticated=true");
      setStep("choose");
    } catch (error) {
      console.log("Something went wrong", error);
    }
  });

  return { register, onSubmit, formState, setStep, step, email };
}
