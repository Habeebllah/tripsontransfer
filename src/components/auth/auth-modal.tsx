"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronLeft } from "lucide-react";
import AuthOptions from "./auth-options";
import VerifyEmailAddress from "./verify-email-address";
import SignUpEmail from "./sign-up-email";
import SignUpPhone from "./sign-up-phone";
import { useAuthentication } from "@/context/authenticaion-context";
import useAuth from "./hooks/use-auth";
import useSignUpEmail from "./hooks/use-sign-up-email";
import useSignUpPhone from "./hooks/use-sign-up-phone";
import useVerifyEmailAddress from "./hooks/use-verify-email-address";
import { useTranslation } from "react-i18next";

export default function AuthModal() {
  const { t } = useTranslation();
  const { closeAuthModal, isAuthModalOpen } = useAuthentication();
  const { setStep, step, resetStep } = useAuth();

  const {
    register: emailRegister,
    handleEmailSignUp,
    errors: emailErrors,
    email: emailInput,
    isSubmitting: isEmailSubmitting,
  } = useSignUpEmail(() => setStep("verify"));

  const {
    register: phoneRegister,
    handlePhoneSignUp,
    errors: phoneErrors,
    phoneNumber: phoneInput,
    isSubmitting: isPhoneSubmitting,
    control: phoneControl,
  } = useSignUpPhone(() => setStep("verify"));

  const {
    register: otpRegister,
    onOtpSubmit,
    errors: otpErrors,
    isSubmitting: isOtpSubmitting,
    reset: resetOtpForm,
  } = useVerifyEmailAddress(emailInput || "", phoneInput || "", () => {
    setStep("choose");
    resetOtpForm();
    resetStep();
  });

  const title =
    step === "choose" ? (
      <div className="flex-start gap-2">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="48" height="48" rx="8" fill="#1F0F94" />
          <path
            d="M19.2383 12.1738H19.2476L19.2383 12.1924V12.1738Z"
            fill="#14E067"
          />
          <path
            d="M27.8075 12.1924L18.4812 33.0712H11.7751L18.291 18.4857H8L10.8104 12.1924H27.8075Z"
            fill="white"
          />
          <path
            d="M35.7145 14.6279C31.369 14.6279 27.4316 17.1833 25.66 21.1485L19.2461 35.5021H23.6565C25.0525 35.5021 26.3186 34.6813 26.889 33.4059L31.0815 24.0192C31.9209 22.1363 33.7945 20.9213 35.8583 20.9213H37.0038L39.8188 14.6279H35.7145ZM24.2687 33.2668H23.2484L24.4264 30.6279H25.4467L24.2687 33.2668ZM25.7574 29.9369H24.7371L25.8084 27.5346H26.8287L25.7574 29.9369ZM27.1394 26.8436H26.1191L27.1904 24.4459H28.2107L27.1394 26.8436ZM28.7162 23.3189L28.5215 23.7502H27.5012L28.0299 22.563C28.22 22.1363 28.4426 21.7282 28.6977 21.3479H29.9731C29.4675 21.9323 29.0409 22.5908 28.7162 23.3189ZM30.6687 20.6616H29.2125C29.7087 20.054 30.2884 19.5207 30.9331 19.0801H33.4188C32.4032 19.4094 31.4664 19.952 30.6687 20.6616ZM35.4548 18.3845H32.1342C33.2333 17.865 34.453 17.5821 35.7145 17.5821H35.8119L35.4548 18.3845Z"
            fill="#14E067"
          />
        </svg>

        <h3 className="text-Grey-600 text-lg font-bold md:text-xl lg:text-2xl">
          {t("auth_modal_title")}
        </h3>
      </div>
    ) : step === "email" || step === "phone" ? (
      <div className="flex-start gap-3">
        <button
          onClick={() => {
            setStep("choose");
            resetStep();
          }}
        >
          <ChevronLeft />
          <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
            {t("auth_modal_title")}
          </h2>
        </button>
      </div>
    ) : (
      <button
        onClick={() => {
          setStep("choose");
          resetStep();
        }}
      >
        <ChevronLeft />
      </button>
    );

  return (
    <Dialog open={isAuthModalOpen} onOpenChange={closeAuthModal}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto"
      >
        <DialogHeader className="pb-2">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="w-full">
          {step === "choose" ? (
            <AuthOptions setStep={setStep} />
          ) : step === "email" ? (
            <SignUpEmail
              register={emailRegister}
              onSubmit={handleEmailSignUp}
              errors={emailErrors?.email}
              email={emailInput || ""}
              isSubmitting={isEmailSubmitting}
            />
          ) : step === "phone" ? (
            <SignUpPhone
              register={phoneRegister}
              onSubmit={handlePhoneSignUp}
              errors={phoneErrors?.phoneNumber}
              phoneNumber={phoneInput || ""}
              control={phoneControl}
              isSubmitting={isPhoneSubmitting}
            />
          ) : (
            <VerifyEmailAddress
              register={otpRegister("otp")}
              onSubmit={onOtpSubmit}
              errors={otpErrors?.otp}
              email={emailInput || ""}
              phoneNumber={phoneInput || ""}
              isSubmitting={isOtpSubmitting}
              resetOtpForm={resetOtpForm}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
