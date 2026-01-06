import { useEffect, useState } from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PassengerNoShowProofSchema,
  PassengerNoShowProofFormValues,
} from "../schema";
import { showToast } from "@/lib/toast";
import { useAuthentication } from "@/context/authenticaion-context";
import { handleError } from "@/helpers/status";
import { sendPassengerNoShowProofAction } from "@/lib/actions/carrier-ride.action";
import { stripHtml } from "@/helpers/string";

export const usePassengerNoShowProofForm = ({
  data,
}: {
  data: DriverOffer;
}) => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const { user } = useAuthentication();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    trigger,
    watch,
    setValue,
    reset,
  } = useForm<PassengerNoShowProofFormValues>({
    resolver: zodResolver(
      PassengerNoShowProofSchema,
    ) as Resolver<PassengerNoShowProofFormValues>,
    defaultValues: {
      arrival_time: "",
      waiting_duration_minutes: 0,
      multiple_phone_attempts: false,
      phone_attempts_count: 0,
      sent_inapp_message: false,
      physically_present: false,
      no_response_from_passenger: false,
      vehicle_plate: "",
      vehicle_name: "",
      driver_license_id: "",
      additional_notes: "",
      driver_name: "",
      arrival_proof: "",
      waiting_proof: "",
      communication_proof: "",
      location_proof: "",
      additional_proof: "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("driver_name", `${user.fullname}`);
      setValue("vehicle_name", data.carrier_vehicle_name);
      setValue("driver_license_id", data.carrier_code);
    }
  }, [user, setValue, data.carrier_vehicle_name, data.carrier_code]);

  const onSubmit = async (formValues: PassengerNoShowProofFormValues) => {
    if (
      !formValues.multiple_phone_attempts ||
      !formValues.sent_inapp_message ||
      !formValues.physically_present ||
      !formValues.no_response_from_passenger
    ) {
      showToast("Please confirm all declaration checkboxes.", "error");
      return;
    }
    const formData = new FormData();

    formData.append("driver", String(user?.id || 0));
    formData.append("request_type", String(data.offer_type));
    formData.append("ride_request", String(data.request_id));
    formData.append(
      "multiple_phone_attempts",
      String(formValues.multiple_phone_attempts),
    );
    formData.append(
      "phone_attempts_count",
      String(formValues.phone_attempts_count),
    );
    formData.append(
      "sent_inapp_message",
      String(formValues.sent_inapp_message),
    );
    formData.append(
      "physically_present",
      String(formValues.physically_present),
    );
    let formattedArrivalTime = formValues.arrival_time;
    if (data.pickup_date && formValues.arrival_time) {
      try {
        const datePart = new Date(data.pickup_date).toISOString().split("T")[0];
        const timePart =
          formValues.arrival_time.length === 5
            ? `${formValues.arrival_time}:00`
            : formValues.arrival_time;
        formattedArrivalTime = `${datePart}T${timePart}`;
      } catch (error) {
        console.error("Date formatting error", error);
      }
    }
    formData.append("arrival_time", formattedArrivalTime);
    formData.append(
      "waiting_duration_minutes",
      String(formValues.waiting_duration_minutes),
    );
    formData.append(
      "no_response_from_passenger",
      String(formValues.no_response_from_passenger),
    );
    formData.append("vehicle_plate", formValues.vehicle_plate);
    formData.append("vehicle_name", formValues.vehicle_name || "");
    formData.append("driver_license_id", formValues.driver_license_id);
    formData.append("additional_notes", formValues.additional_notes || "");

    const appendFile = (
      field: keyof PassengerNoShowProofFormValues,
      fileDataUrl: string | undefined,
    ) => {
      if (fileDataUrl && fileDataUrl.startsWith("data:")) {
        const blob = dataURLtoBlob(fileDataUrl);
        const ext = blob.type.split("/")[1] || "jpg";
        formData.append(field, blob, `${field}.${ext}`);
      }
    };

    appendFile("arrival_proof", formValues.arrival_proof);
    appendFile("waiting_proof", formValues.waiting_proof);
    appendFile("communication_proof", formValues.communication_proof);
    appendFile("location_proof", formValues.location_proof);
    if (formValues.additional_proof) {
      appendFile("additional_proof", formValues.additional_proof);
    }

    try {
      const rsp = await sendPassengerNoShowProofAction(formData);

      if (rsp.error) {
        showToast(stripHtml(rsp.message), "error");
      } else {
        setShowModal(false);
        showToast("Proof submitted successfully!");
        reset();
        setStep(1);
      }
    } catch (error) {
      console.log("Something went wrong", error);
      handleError("Something went wrong");
    }
  };

  const handleFileChange =
    (field: keyof PassengerNoShowProofFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          showToast("File size must be less than 2MB", "error");
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          setValue(field, reader.result as string, { shouldValidate: true });
        };
        reader.readAsDataURL(file);
      }
    };

  const handleRemoveFile = (field: keyof PassengerNoShowProofFormValues) => {
    setValue(field, "", { shouldValidate: true });
  };

  return {
    formState: { errors, isSubmitting },
    register,
    onSubmit: handleSubmit(onSubmit),
    handleFileChange,
    handleRemoveFile,
    showModal,
    setShowModal,
    step,
    setStep,
    trigger,
    watch,
    setValue,
  };
};

function dataURLtoBlob(dataURL: string): Blob {
  const arr = dataURL.split(",");
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}
