import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LegalEntityCarrierFormSchema,
  LegalEntityCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";

export const useLegalEntityCarrierForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
    setValue,
    watch,
  } = useForm<LegalEntityCarrierFormSchemaType>({
    resolver: zodResolver(LegalEntityCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      registrationNumber: "",
      taxIdentificationNumber: "",
      language: "",
      residentialAddress: "",
    },
  });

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
    reset,
    setValue,
    watch,
  };
};
