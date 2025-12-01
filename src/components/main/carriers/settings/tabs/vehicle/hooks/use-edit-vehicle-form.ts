import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { additionalInfoFormSchema, AdditionalInfoFormValues } from "../schemas";

export const useEditVehicleForm = (
  defaultValues?: AdditionalInfoFormValues,
) => {
  const { watch, control, handleSubmit, formState, setValue, register } =
    useForm<AdditionalInfoFormValues>({
      resolver: zodResolver(additionalInfoFormSchema),
      defaultValues: defaultValues || {
        carPhotos: [],
        defaultOptions: [],
        autocancelBeforeRide: 15,
        autocancelAfterRide: 15,
      },
    });

  const carPhotos = watch("carPhotos");
  const defaultOptions = watch("defaultOptions");
  const autocancelBeforeRide = watch("autocancelBeforeRide");
  const autocancelAfterRide = watch("autocancelAfterRide");

  const toggleOption = (option: string) => {
    setValue(
      "defaultOptions",
      defaultOptions.includes(option)
        ? defaultOptions.filter((o) => o !== option)
        : [...defaultOptions, option],
    );
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      const newPhotos = filesArray.map((file) => URL.createObjectURL(file));
      setValue("carPhotos", [...carPhotos, ...newPhotos]);
    }
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = carPhotos.filter((_, i) => i !== index);
    setValue("carPhotos", newPhotos);
  };

  const onSubmit = async (data: AdditionalInfoFormValues) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return {
    control,
    formState,
    setValue,
    watch,
    onSubmit: handleSubmit(onSubmit),
    register,
    carPhotos,
    defaultOptions,
    autocancelBeforeRide,
    autocancelAfterRide,
    toggleOption,
    handlePhotoUpload,
    handleRemovePhoto,
  };
};
