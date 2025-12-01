import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LegalEntityCarrierFormSchema,
  LegalEntityCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";

const mockExistingLegalEntityCarrierProfile: LegalEntityCarrierFormSchemaType =
  {
    fullName: "Acme Corp",
    registrationNumber: "LEGAL123",
    taxIdentificationNumber: "987654321",
    language: "en",
    registrationAddress: "9004 The Woodlands, South Janisworth...",
  };

export const useLegalEntityCarrierForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
  } = useForm<LegalEntityCarrierFormSchemaType>({
    resolver: zodResolver(LegalEntityCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      registrationNumber: "",
      taxIdentificationNumber: "",
      language: "",
      registrationAddress: "",
    },
  });

  useEffect(() => {
    const fetchExistingLegalEntityCarrierProfile = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (mockExistingLegalEntityCarrierProfile) {
        reset(mockExistingLegalEntityCarrierProfile);
      }
    };

    fetchExistingLegalEntityCarrierProfile();
  }, [reset]);

  const onSubmit = async (data: LegalEntityCarrierFormSchemaType) => {
    console.log("Legal Entity Carrier Profile Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    showToast("Updated legal entity carrier profile successfully");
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
