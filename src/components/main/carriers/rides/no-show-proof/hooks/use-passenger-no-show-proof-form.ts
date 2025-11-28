import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PassengerNoShowProofSchema,
  PassengerNoShowProofFormValues,
} from "../schema";
import { showToast } from "@/lib/toast";
import { useRouter } from "next/navigation";

export const usePassengerNoShowProofForm = () => {
  const { push } = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [proofPhotos, setProofPhotos] = useState<string[]>([]); // This will hold the URLs or base64 strings of the uploaded photos

  const form = useForm<PassengerNoShowProofFormValues>({
    resolver: zodResolver(PassengerNoShowProofSchema),
    defaultValues: {
      proofPhotos: [],
    },
  });

  useEffect(() => {
    form.setValue("proofPhotos", proofPhotos);
  }, [proofPhotos, form]);

  const onSubmit = async (data: PassengerNoShowProofFormValues) => {
    // In a real application, you would send the data to your backend
    // For now, let's just log it.
    console.log("No Show Proof Data:", data);
    // You would likely upload the files to a storage service (e.g., S3) here
    // and then send the resulting URLs to your backend.
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
    setShowModal(false);
    showToast("Proof submitted successfully!");
    push("/carrier/rides");
    form.reset(); // Reset form after submission
    setProofPhotos([]); // Clear photos
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setProofPhotos((prev) => [...prev, reader.result as string]);
          };
          reader.readAsDataURL(file); // Or use a different method if uploading directly
        } else {
          console.warn("Non-image file detected and skipped:", file.name);
        }
      });
    }
  };

  const handleRemovePhoto = (index: number) => {
    setProofPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    ...form,
    onSubmit: form.handleSubmit(onSubmit),
    proofPhotos,
    handlePhotoUpload,
    handleRemovePhoto,
    showModal,
    setShowModal,
  };
};
