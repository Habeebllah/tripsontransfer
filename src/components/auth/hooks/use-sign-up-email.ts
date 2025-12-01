import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmailSignUpSchema, EmailSignUpSchemaType } from "../schemas";
import { loginRegisterEmailAction } from "@/lib/actions/auth.action";
import { handleError } from "@/helpers/status";

export default function useSignUpEmail(onSuccess: () => void) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<EmailSignUpSchemaType>({
    resolver: zodResolver(EmailSignUpSchema),
    defaultValues: {
      email: "",
    },
  });

  const email = watch("email");

  const handleEmailSignUp = handleSubmit(async (data) => {
    try {
      const rsp = await loginRegisterEmailAction({ email: data.email ?? "" });
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        onSuccess();
      }
    } catch (error) {
      console.error("Error during email sign up:", error);
      handleError("Something went wrong during email sign up.");
    }
  });

  return {
    register,
    handleEmailSignUp,
    errors,
    email,
    isSubmitting,
  };
}
