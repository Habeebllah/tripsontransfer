import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MakeOfferSchema, MakeOfferSchemaType } from "../schema";
import { showToast } from "@/lib/toast";
import {
  createDeliveryOfferRequestAction,
  createHourlyOfferRequestAction,
  createRideOfferRequestAction,
} from "@/lib/actions/ride.action";

export default function useMakeOffer({
  id,
  request_type,
}: {
  id: number;
  request_type: string;
}) {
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
      carrier_vehicle_driver: undefined,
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
  const selectedDriverId = watch("carrier_vehicle_driver");

  const onSubmit = async (data: MakeOfferSchemaType) => {
    try {
      if (request_type === "ride_offer") {
        const payload: RideOfferRequestPayload = {
          ride_offer_request: data.ride_offer_request,
          offer_validity: data.offer_validity,
          carrier_vehicle: Number(data.carrier_vehicle),
          carrier_vehicle_driver: Number(data.carrier_vehicle_driver),
          offer_price: data.offer_price,
          has_wifi: data.has_wifi,
          has_ac: data.has_ac,
          has_charger: data.has_charger,
          has_armored: data.has_armored,
          has_water: data.has_water,
          has_disabled: data.has_disabled,
        };

        const response = await createRideOfferRequestAction(payload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          showToast(response.message || "Offer sent successfully!");
          setSuccessModalOpen(true);
        }
      } else if (request_type === "hourly_ride") {
        const payload: HourlyOfferRequestPayload = {
          hourly_request: data.ride_offer_request,
          offer_validity: data.offer_validity,
          carrier_vehicle: Number(data.carrier_vehicle),
          carrier_vehicle_driver: Number(data.carrier_vehicle_driver),
          offer_price: data.offer_price,
          has_wifi: data.has_wifi,
          has_ac: data.has_ac,
          has_charger: data.has_charger,
          has_armored: data.has_armored,
          has_water: data.has_water,
          has_disabled: data.has_disabled,
        };

        const response = await createHourlyOfferRequestAction(payload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          showToast(response.message || "Offer sent successfully!");
          setSuccessModalOpen(true);
        }
      } else if (request_type === "delivery") {
        const payload: DeliveryOfferRequestPayload = {
          delivery_request: data.ride_offer_request,
          offer_validity: data.offer_validity,
          carrier_vehicle: Number(data.carrier_vehicle),
          carrier_vehicle_driver: Number(data.carrier_vehicle_driver),
          offer_price: data.offer_price,
        };

        const response = await createDeliveryOfferRequestAction(payload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          showToast(response.message || "Offer sent successfully!");
          setSuccessModalOpen(true);
        }
      }
    } catch{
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
    selectedVehicleId,
    selectedDriverId,
    watch,
  };
}
