import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, ContactSchemaType } from "../schema";

export default function useContact() {
  const { register, handleSubmit, formState, reset, control } =
    useForm<ContactSchemaType>({
      resolver: zodResolver(ContactSchema),
      defaultValues: {
        fullName: "",
        email: "",
        message: "",
      },
    });

  const onSubmit = async (data: ContactSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      showToast("Sent Successfully");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Something went wrong",
        "error",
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
