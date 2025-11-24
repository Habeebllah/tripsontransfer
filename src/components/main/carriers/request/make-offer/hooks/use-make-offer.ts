import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MakeOfferSchema, MakeOfferSchemaType } from "../schema";
import { showToast } from "@/lib/toast";

export default function useMakeOffer({ id }: { id: string }) {
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isDriverModalOpen, setIsDriverModalOpen] = useState(false);
  const [isLimitedTimeOfferModalOpen, setIsLimitedTimeOfferModalOpen] =
    useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const form = useForm<MakeOfferSchemaType>({
    resolver: zodResolver(MakeOfferSchema),
    defaultValues: {
      validFor: "",
      selectedVehicle: "",
      selectedDriver: "",
      price: "",
      price2: "",
      features: [],
    },
  });
  const { register, handleSubmit, formState, reset, control, watch, setValue } =
    form;

  const defaultOptions = watch("features");

  const handleToggleOption = (option: string) => {
    if (defaultOptions.includes(option)) {
      setValue(
        "features",
        defaultOptions.filter((item) => item !== option),
      );
    } else {
      setValue("features", [...defaultOptions, option]);
    }
  };

  const onSubmit = (data: MakeOfferSchemaType) => {
    console.log(data);
    if (!id) {
      showToast("Offer ID is missing.", "error");
      return;
    }

    try {
      showToast("Offer sent successfully!");
      setSuccessModalOpen(true);
      reset();
    } catch (error) {
      console.log("🚀 ~ onSubmit ~ error:", error);
      showToast("Something went wrong", "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    successModalOpen,
    setSuccessModalOpen,
    isVehicleModalOpen,
    setIsVehicleModalOpen,
    isDriverModalOpen,
    setIsDriverModalOpen,
    isLimitedTimeOfferModalOpen,
    setIsLimitedTimeOfferModalOpen,
    form,
    handleToggleOption,
    defaultOptions,
  };
}
