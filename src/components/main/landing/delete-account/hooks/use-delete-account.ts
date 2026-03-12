import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DeleteAccountSchema,
  DeleteAccountSchemaType,
} from "../schemas";

export default function useDeleteAccount() {
  const { register, handleSubmit, formState, reset } =
    useForm<DeleteAccountSchemaType>({
      resolver: zodResolver(DeleteAccountSchema),
      defaultValues: {
        reason: "",
        fullName: "",
        email: "",
        username: "",
      },
    });

  const onSubmit = async (values: DeleteAccountSchemaType) => {
    try {
      // TODO: wire to backend endpoint when available
      console.log("Delete account request:", values);
      showToast("Your request has been received.");
      reset();
    } catch (error: unknown) {
      let errorMessage = "Something went wrong";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      showToast(errorMessage, "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
  };
}
