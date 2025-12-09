import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IndividualCarrierFormSchema,
  IndividualCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";

export const useIndividualCarrierForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
    setValue,
    watch,
  } = useForm<IndividualCarrierFormSchemaType>({
    resolver: zodResolver(IndividualCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      taxIdentificationNumber: "",
      language: "",
      residentialAddress: "",
    },
  });

  const onSubmit = async (data: IndividualCarrierFormSchemaType) => {
    console.log("Individual Carrier Profile Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    showToast("Updated individual carrier profile successfully");
  };

  return {
    control,
    isValid,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
    register,
    errors,
    reset,
    setValue,
    watch,
  };
};
