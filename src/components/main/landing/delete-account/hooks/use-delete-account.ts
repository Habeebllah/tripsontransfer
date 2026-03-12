import { showToast } from "@/lib/toast";
import { deleteAccountAction } from "@/lib/actions/app.action";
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
      },
    });

  const onSubmit = async (values: DeleteAccountSchemaType) => {
    try {
      const response = await deleteAccountAction(values);

      if (response.error) {
        showToast(response.message, "error");
        return;
      }

      showToast(response.message);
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
