import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, ContactSchemaType } from "../schema";
import { contactUsAction } from "@/lib/actions/app.action";
import { handleError, handleSuccess } from "@/helpers/status";

export default function useContact() {
  const { register, handleSubmit, formState, reset, control } =
    useForm<ContactSchemaType>({
      resolver: zodResolver(ContactSchema),
      defaultValues: {
        name: "",
        email: "",
        message: "",
      },
    });

  const onSubmit = async (data: ContactSchemaType) => {
    try {
      const rsp = await contactUsAction(data);
      if (rsp?.error) {
        handleError(rsp?.message);
        reset();
      } else {
        handleSuccess(rsp.message);
      }
    } catch (error) {
      handleError(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      reset();
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
  };
}
