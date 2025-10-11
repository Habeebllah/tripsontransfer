import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RideSchema, RideSchemaType } from "../schemas";

export default function useRide() {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<RideSchemaType>({
      resolver: zodResolver(RideSchema),
      defaultValues: {
        from: "",
        to: "",
        pickup: undefined,
        time: "",
        return: [],
        adult: 1,
        children: undefined,
        luggage: 1,
      },
    });

    

  const onSubmit = async (data: RideSchemaType) => {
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
