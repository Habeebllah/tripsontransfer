import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AgentSchema, AgentSchemaType } from "../schemas";

export default function useAgent() {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<AgentSchemaType>({
      resolver: zodResolver(AgentSchema),
      defaultValues: {
        companyName: "",
        quantity: 1,
      },
    });

  const onSubmit = async (data: AgentSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      showToast("Successfully!");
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
    reset,
    control,
    setValue,
    watch,
  };
}
