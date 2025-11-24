import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CarrierProfileFormSchema,
  CarrierProfileFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";

// Mock data for an existing carrier profile
const mockExistingCarrierProfile: CarrierProfileFormSchemaType = {
  country: "NG", // Example: Nigeria
  entityType: "individual", // Example: individual
};

export const useCarrierProfile = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid },
    setValue,
    watch,
    reset,
  } = useForm<CarrierProfileFormSchemaType>({
    resolver: zodResolver(CarrierProfileFormSchema),
    mode: "onChange",
    defaultValues: {
      country: "",
      entityType: undefined,
    },
  });

  const entityType = watch("entityType");

  useEffect(() => {
    const fetchExistingCarrierProfile = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (mockExistingCarrierProfile) {
        reset(mockExistingCarrierProfile);
      }
    };

    fetchExistingCarrierProfile();
  }, [reset]);

  const onSubmit = async (data: CarrierProfileFormSchemaType) => {
    console.log("Carrier Profile Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // TODO: Implement actual navigation based on entityType for carrier profile
    showToast("Updated carrier profile successfully");
  };

  return {
    control,
    isValid,
    isSubmitting,
    setValue,
    watch,
    onSubmit: handleSubmit(onSubmit),
    entityType,
  };
};
