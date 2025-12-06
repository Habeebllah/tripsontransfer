import Image from "next/image";
import { Button } from "../ui/button";
// import Apple from "/public/svgs/auth/apple.svg";
// import Facebook from "/public/svgs/auth/facebook.svg";
import Google from "/public/svgs/auth/google.svg";
import Mail from "/public/svgs/auth/mail.svg";
import Phone from "/public/svgs/auth/phone.svg";
import { handleError, handleSuccess } from "@/helpers/status";
import { useSocialHooks } from "@/hooks/use-social-hooks";
import { useAuthentication } from "@/context/authenticaion-context";

interface AuthOptionsProps {
  setStep: React.Dispatch<React.SetStateAction<AuthOption>>;
}

export default function AuthOptions({ setStep }: AuthOptionsProps) {
  const { closeAuthModal } = useAuthentication();
  const { loginGoogle } = useSocialHooks({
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
      >
        <Image
          src={Google}
          alt="google icon"
          className="absolute left-3 size-6 object-contain"
        />
        <span>Continue with Google</span>
      </Button>
      {/* <Button
        disabled
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
      >
        <Image
          src={Facebook}
          alt="Facebook icon"
          className="absolute left-3 size-6 object-contain"
        />
        <span>Continue with Facebook</span>
      </Button>
      <Button
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        disabled
      >
        <Image
          src={Apple}
          alt="Apple icon"
          className="absolute left-3 size-6 object-contain"
        />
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
        <span>Continue with email</span>
      </Button>
      <Button
        className="border-Grey-100! flex-center text-Grey-900! relative min-h-12 w-full border bg-white! text-sm font-semibold shadow-[0px_1px_2px_0px_#0D0D120F] disabled:cursor-not-allowed disabled:opacity-90 md:text-base"
        onClick={() => setStep("phone")}
      >
        <Image
          src={Phone}
          alt="Phone icon"
          className="absolute left-3 size-6 object-contain"
        />
        <span>Continue with phone</span>
      </Button>
    </div>
  );
}
