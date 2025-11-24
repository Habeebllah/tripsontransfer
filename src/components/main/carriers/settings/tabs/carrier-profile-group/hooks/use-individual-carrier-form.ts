import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IndividualCarrierFormSchema,
  IndividualCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";

// Mock data for an existing individual carrier profile
const mockExistingIndividualCarrierProfile: IndividualCarrierFormSchemaType = {
  fullName: "John Doe",
  taxIdentificationNumber: "123456789",
  language: "en", // Example: English
  registrationAddress: "9004 The Woodlands, South Janisworth...",
};

export const useIndividualCarrierForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
  } = useForm<IndividualCarrierFormSchemaType>({
    resolver: zodResolver(IndividualCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      taxIdentificationNumber: "",
      language: "",
      registrationAddress: "",
    },
  });

  useEffect(() => {
    const fetchExistingIndividualCarrierProfile = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (mockExistingIndividualCarrierProfile) {
        reset(mockExistingIndividualCarrierProfile);
      }
    };

    fetchExistingIndividualCarrierProfile();
  }, [reset]);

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
  };
};
