import { useEffect } from "react";
import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdditionalInfoSchema, AdditionalInfoSchemaType } from "../schemas";
import { useBooking } from "@/context/booking-context";

export default function useAdditionalInfo() {
  const { register, handleSubmit, formState, reset, control, setValue, watch } =
    useForm<AdditionalInfoSchemaType>({
      resolver: zodResolver(AdditionalInfoSchema),
      defaultValues: {
        flightNumber: "",
        nameOnSign: "",
        additionalComment: "",
      },
    });

  const {
    flightNumber,
    setFlightNumber,
    nameOnSign,
    setNameOnSign,
    additionalComment,
    setAdditionalComment,
  } = useBooking();

  // Sync form values with context
  useEffect(() => {
    setValue("flightNumber", flightNumber);
    setValue("nameOnSign", nameOnSign);
    setValue("additionalComment", additionalComment);
  }, [flightNumber, nameOnSign, additionalComment, setValue]);

  // Update context when form values change
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "flightNumber") setFlightNumber(value.flightNumber || "");
      if (name === "nameOnSign") setNameOnSign(value.nameOnSign || "");
      if (name === "additionalComment")
        setAdditionalComment(value.additionalComment || "");
    });
    return () => subscription.unsubscribe();
  }, [watch, setFlightNumber, setNameOnSign, setAdditionalComment]);

  const onSubmit = async (data: AdditionalInfoSchemaType) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    try {
      setFlightNumber(data.flightNumber || "");
      setNameOnSign(data.nameOnSign || "");
      setAdditionalComment(data.additionalComment || "");

      showToast("Additional Information Saved Successfully!");
    } catch (error: unknown) {
      let errorMessage = "Something went wrong";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      showToast(errorMessage, "error");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    reset,
    control,
    setValue,
    watch,
    flightNumber,
    nameOnSign,
    additionalComment,
  };
}
