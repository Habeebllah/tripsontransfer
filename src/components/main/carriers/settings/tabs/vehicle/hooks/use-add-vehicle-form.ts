import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddVehicleFormValues, addVehicleFormSchema } from "../schemas";
import { useRouter } from "next/navigation";

export const useAddVehicleForm = () => {
  const { push } = useRouter();
  const { control, handleSubmit, formState, setValue, watch, register } =
    useForm<AddVehicleFormValues>({
      resolver: zodResolver(addVehicleFormSchema),
      defaultValues: {
        brand: "",
        model: "",
        manufactureYear: "",
        color: "",
        licensePlateNumber: "",
        numberOfPassengerSeats: "",
        numberOfLuggagePlaces: "",
      },
    });

  const onSubmit = async (data: AddVehicleFormValues) => {
    console.log("Add Vehicle Form Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    push("/carrier/settings/vehicle/edit");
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
