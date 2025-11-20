import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { InviteUserSchema, InviteUserSchemaType } from "../schema";
import { showToast } from "@/lib/toast";

export const useInviteUser = () => {
  const [showModal, setShowModal] = useState(false);
  const form = useForm<InviteUserSchemaType>({
    resolver: zodResolver(InviteUserSchema),
    defaultValues: {
      roles: [],
      email: "",
    },
  });
  const { control, handleSubmit, formState, watch, setValue, reset, register } =
    form;
  const { isSubmitting, errors } = formState;

  const roleOptions = watch("roles");

  const handleToggleOption = (option: string) => {
    if (roleOptions.includes(option)) {
      setValue(
        "roles",
        roleOptions.filter((item) => item !== option),
      );
    } else {
      setValue("roles", [...roleOptions, option]);
    }
  };

  const onSubmit = (values: InviteUserSchemaType) => {
    console.log("🚀 ~ onSubmit ~ values:", values);
    showToast("User invited successfully!");
    setShowModal(false);
    reset();
  };

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isSubmitting,
    showModal,
    setShowModal,
    roleOptions,
    handleToggleOption,
    register,
    errors,
  };
};
