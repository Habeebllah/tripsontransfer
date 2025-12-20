import { showToast } from "@/lib/toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountInfoSchema, AccountInfoSchemaType } from "../../schemas";
import { handleError } from "@/helpers/status";
import { updateUserInfoAction } from "@/lib/actions/auth.action";
import { useRouter } from "next/navigation";

export default function useAccountInfo({ user }: { user: UserProfile | null }) {
  const { refresh } = useRouter();
  const { register, handleSubmit, formState, control, setValue, watch } =
    useForm<AccountInfoSchemaType>({
      resolver: zodResolver(AccountInfoSchema),
      defaultValues: {
        fullName: (user && user.fullname) ?? "",
        email: (user && user.email) ?? "",
        phone: (user && user.phone) ?? "",
        profile_picture: undefined,
        residentialAddress: (user && user.address) ?? "",
      },
    });

  const onSubmit = async (data: AccountInfoSchemaType) => {
    const formData = new FormData();
    formData.append("fullname", data.fullName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("address", data.residentialAddress);

    if (data.profile_picture) {
      formData.append("profile_picture", data.profile_picture);
      formData.append("profile_pix", data.profile_picture);
    }

    try {
      const rsp = await updateUserInfoAction(formData);

      if (rsp.error) {
        showToast(rsp.message, "error");
      } else {
        showToast(rsp.message, "success");
        refresh();
      }
    } catch (error) {
      console.log("Something went wrong", error);
      handleError("Something went wrong");
    }
  };

  return {
    register,
    onSubmit: handleSubmit(onSubmit),
    formState,
    control,
    setValue,
    watch,
  };
}
