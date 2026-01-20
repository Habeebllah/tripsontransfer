import Image from "next/image";
import { Button } from "../ui/button";
import Google from "/public/svgs/auth/google.svg";
import Apple from "/public/svgs/auth/apple.svg";
import Mail from "/public/svgs/auth/mail.svg";
import Phone from "/public/svgs/auth/phone.svg";
import { handleError, handleSuccess } from "@/helpers/status";
import { useSocialHooks } from "@/hooks/use-social-hooks";
import { useAuthentication } from "@/context/authenticaion-context";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";

interface AuthOptionsProps {
  setStep: React.Dispatch<React.SetStateAction<AuthOption>>;
}

export default function AuthOptions({ setStep }: AuthOptionsProps) {
  const { t } = useTranslation();
  const { closeAuthModal } = useAuthentication();
  const { loginGoogle, loginApple, isSubmittingGoogle, isSubmittingApple } =
    useSocialHooks({
      onSuccess: (message) => {
        handleSuccess(message);
        closeAuthModal();
      },
      onError: (message) => handleError(message),
    });

  return (
    <div className="col-start w-full gap-5">
      <Button
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        onClick={() => loginGoogle()}
        disabled={isSubmittingGoogle}
      >
        {isSubmittingGoogle ? (
          <Loader2 className="text-Secondary-900 size-6 animate-spin" />
        ) : (
          <Image
            src={Google}
            alt="google icon"
            className="absolute left-3 size-6 object-contain"
          />
        )}
        <span>{t("auth_options_google")}</span>
      </Button>
      {/* <Button
        onClick={() => loginApple()}
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        disabled={isSubmittingApple}
      >
        {isSubmittingApple ? (
          <Loader2 className="text-Secondary-900 size-6 animate-spin" />
        ) : (
          <Image
            src={Apple}
            alt="apple icon"
            className="absolute left-3 size-6 object-contain"
          />
        )}
        <span>Continue with Apple</span>
      </Button> */}
      <Button
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        onClick={() => setStep("email")}
      >
        <Image
          src={Mail}
          alt="Mail icon"
          className="absolute left-3 size-6 object-contain"
        />
        <span>{t("auth_options_email")}</span>
      </Button>
      {/* <Button
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        onClick={() => setStep("phone")}
      >
        <Image
          src={Phone}
          alt="Phone icon"
          className="absolute left-3 size-6 object-contain"
        />
        <span>{t("auth_options_phone")}</span>
      </Button> */}
    </div>
  );
}
