import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MakeOfferSchema, MakeOfferSchemaType } from "../schema";
import { showToast } from "@/lib/toast";

export default function useMakeOffer({ id }: { id: number }) {
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isDriverModalOpen, setIsDriverModalOpen] = useState(false);
  const [isLimitedTimeOfferModalOpen, setIsLimitedTimeOfferModalOpen] =
    useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const form = useForm<MakeOfferSchemaType>({
    resolver: zodResolver(MakeOfferSchema),
    defaultValues: {
      ride_offer_request: id,
      offer_validity: "",
      carrier_vehicle: "",
      carrier_vehicle_driver: "",
      offer_price: "",
      has_wifi: false,
      has_ac: false,
      has_charger: false,
      has_armored: false,
      has_water: false,
      has_disabled: false,
    },
  });
  const { register, handleSubmit, formState, reset, control, watch } = form;
  const selectedVehicleId = watch("carrier_vehicle");

  const onSubmit = (data: MakeOfferSchemaType) => {
    console.log(data);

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
    selectedVehicleId
  };
}
