import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddVehicleFormValues, addVehicleFormSchema } from "../schemas";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";
import { createVehicleAction } from "@/lib/actions/carrier.action";

export const useAddVehicleForm = () => {
  const { push } = useRouter();
  const { control, handleSubmit, formState, setValue, watch, register, reset } =
    useForm<AddVehicleFormValues>({
      resolver: zodResolver(addVehicleFormSchema),
      defaultValues: {
        brand: "",
        model: "",
        year: "",
        color: "",
        plate_number: "",
        no_of_passengers: undefined,
        no_of_luggage: undefined,
        status: "pending",
        wifi: false,
        ac: false,
        charger: false,
        armored: false,
        water: false,
        disabled: false,
      },
    });

  const onSubmit = async (data: AddVehicleFormValues) => {
    try {
      const rsp = await createVehicleAction(data);
      if (rsp?.error) {
        handleError(rsp?.message);
        reset();
      } else {
        handleSuccess(rsp.message, push, "/carrier/settings?tab=vehicle");
      }
    } catch (error) {
      console.error("🚀 ~ onSubmit ~ error:", error);
      handleError("Something went wrong");
      reset();
    }
  };

  return {
    control,
    formState,
    setValue,
    watch,
    onSubmit: handleSubmit(onSubmit),
    register,
  };
};
