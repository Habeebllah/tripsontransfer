import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  requestBrandModelSchema,
  RequestBrandModelFormValues,
} from "../schemas";
import { showToast } from "@/lib/toast";
import { useState } from "react";

export const useRequestBrandModelForm = () => {
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const { handleSubmit, register, reset, formState } =
    useForm<RequestBrandModelFormValues>({
      resolver: zodResolver(requestBrandModelSchema),
      defaultValues: {
        brand: "",
        model: "",
      },
    });

  const onSubmit = (data: RequestBrandModelFormValues) => {
    console.log("Brand and Model Request:", data);
    setIsSuccessOpen(false);
    showToast("Your request to add brand and model has been sent for review.");
    reset();
  };

  return {
    formState,
    onSubmit: handleSubmit(onSubmit),
    register,
    isSuccessOpen,
    setIsSuccessOpen,
  };
};
