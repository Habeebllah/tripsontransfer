import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AboutMeSchema, AboutMeSchemaType } from "../../schemas";

export default function useAboutMe() {
  const { register, handleSubmit, formState } = useForm<AboutMeSchemaType>({
    resolver: zodResolver(AboutMeSchema),
    defaultValues: {
      fullName: "John Doe", // Placeholder, replace with actual user data
      email: "johndoe@gmail.com", // Placeholder, replace with actual user data
      phoneNumber: "",
      age: "< 21", // Default age selection
    },
  });

  const onSubmit = async (data: AboutMeSchemaType) => {
    console.log(data);
    // Handle form submission, e.g., send data to an API
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
    showToast("User details updated successfully!");
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
  };
}
