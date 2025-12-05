import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { additionalInfoFormSchema, AdditionalInfoFormValues } from "../schemas";
import { editVehicleAction } from "@/lib/actions/carrier.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";

export const useEditVehicleForm = ({
  id,
  vehicle,
  defaultValues,
}: {
  id: string;
  vehicle: CarrierVehiclePayload;
  defaultValues?: AdditionalInfoFormValues;
}) => {
  const { push } = useRouter();
  const { watch, control, handleSubmit, formState, setValue, register } =
    useForm<AdditionalInfoFormValues>({
      resolver: zodResolver(additionalInfoFormSchema),
      defaultValues: defaultValues || {
        wifi: false,
        ac: false,
        charger: false,
        armored: false,
        water: false,
        disabled: false,
        autocancelBeforeRide: 15,
        autocancelAfterRide: 15,
      },
    });

  const { wifi, ac, charger, armored, water, disabled } = watch();
  const autocancelBeforeRide = watch("autocancelBeforeRide");
  const autocancelAfterRide = watch("autocancelAfterRide");

  // const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   if (event.target.files) {
  //     const filesArray = Array.from(event.target.files);
  //     const newPhotos = filesArray.map((file) => URL.createObjectURL(file));
  //     setValue("carPhotos", [...carPhotos, ...newPhotos]);
  //   }
  // };

  // const handleRemovePhoto = (index: number) => {
  //   const newPhotos = carPhotos.filter((_, i) => i !== index);
  //   setValue("carPhotos", newPhotos);
  // };

  const onSubmit = async (data: AdditionalInfoFormValues) => {
    const payload: CarrierVehiclePayload = {
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      plate_number: vehicle.plate_number,
      no_of_passengers: vehicle.no_of_passengers,
      no_of_luggage: vehicle.no_of_luggage,
      status: vehicle.status,
      wifi: data.wifi,
      ac: data.ac,
      charger: data.charger,
      armored: data.armored,
      water: data.water,
      disabled: data.disabled,
    };
    
    try {
      const rsp = await editVehicleAction(id, payload);
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, push, "/carrier/settings?tab=vehicle");
      }
    } catch (error) {
      console.error("🚀 ~ onSubmit ~ error:", error);
      handleError("Something went wrong");
    }
  };

  return {
    control,
    formState,
    setValue,
    watch,
    onSubmit: handleSubmit(onSubmit),
    register,
    wifi,
    ac,
    charger,
    armored,
    water,
    disabled,
    autocancelBeforeRide,
    autocancelAfterRide,
  };
};
