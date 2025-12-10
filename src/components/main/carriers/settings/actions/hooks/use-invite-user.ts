import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { InviteUserSchema, InviteUserSchemaType } from "../schema";
import { showToast } from "@/lib/toast";
import { handleError } from "@/helpers/status";
import { createDriverVehicleAction } from "@/lib/actions/carrier.action";

export const useInviteUser = ({ user }: { user: CarrierVehicleDriver }) => {
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const form = useForm<InviteUserSchemaType>({
    resolver: zodResolver(InviteUserSchema),
    defaultValues: {
      driver: user.id,
      vehicle_id: "",
      fullname: "",
      email: "",
      role: "",
      driver_license_front: undefined,
      driver_license_back: undefined,
      government_id_card_front: undefined,
      government_id_card_back: undefined,
      letter_of_authorization: undefined,
    },
  });
  const { control, handleSubmit, formState, watch, setValue, register } = form;
  const { isSubmitting, errors } = formState;

  const selectedRole = watch("role");
  const selectedVehicleId = watch("vehicle_id");

  const handleSelectRole = (option: string) => {
    if (selectedRole === option) {
      setValue("role", "");
    } else {
      setValue("role", option);
    }
  };

  const onSubmit = async (values: InviteUserSchemaType) => {
    const formData = new FormData();
    formData.append("driver", values.driver.toString());
    formData.append("role", values.role);
    formData.append("fullname", values.fullname);
    formData.append("email", values.email);
    formData.append("government_id_card", values.government_id_card_front);
    formData.append("letter_of_authorization", values.letter_of_authorization);

    try {
      const rsp = await createDriverVehicleAction(values.vehicle_id, formData);

      if (rsp.error) {
        showToast(rsp.message, "error");
      } else {
        showToast(rsp.message, "success");
        showToast("User invited successfully!");
        setShowModal(false);
      }
    } catch (error) {
      console.log("🚀 ~ onSubmit ~ error:", error);
      handleError("Something went wrong");
    }
  };

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isSubmitting,
    showModal,
    setShowModal,
    selectedRole,
    handleSelectRole,
    register,
    errors,
    setValue,
    watch,
    selectedVehicleId,
    isVehicleModalOpen,
    setIsVehicleModalOpen,
  };
};
