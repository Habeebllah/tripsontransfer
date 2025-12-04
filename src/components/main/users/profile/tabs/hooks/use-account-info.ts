import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountInfoSchema, AccountInfoSchemaType } from "../../schemas";
import { useAuthentication } from "@/context/authenticaion-context";

export default function useAccountInfo() {
  const { user } = useAuthentication();

  const { register, handleSubmit, formState, control } =
    useForm<AccountInfoSchemaType>({
      resolver: zodResolver(AccountInfoSchema),
      defaultValues: {
        fullName: (user && user.fullname) ?? "",
        email: (user && user.email) ?? "",
        phoneNumber: "",
      },
    });

  const onSubmit = async (data: AccountInfoSchemaType) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    showToast("User details updated successfully!");
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    control
  };
}
