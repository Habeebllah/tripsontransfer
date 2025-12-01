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

export default function AuthModal() {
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
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.0469 5.21744H14.0585L14.0469 5.24063V5.21744Z"
            fill="#14E067"
          />
          <path
            d="M24.7594 5.24065L13.1014 31.3392H4.71884L12.8638 13.1073H0L3.51304 5.24065H24.7594Z"
            fill="#1F0F94"
          />
          <path
            d="M34.6441 8.28412C29.2122 8.28412 24.2905 11.4783 22.076 16.4348L14.0586 34.3769H19.5716C21.3166 34.3769 22.8992 33.3508 23.6122 31.7566L28.8528 20.0232C29.9021 17.6696 32.2441 16.1508 34.8238 16.1508H36.2557L39.7745 8.28412H34.6441ZM20.3369 31.5827H19.0615L20.534 28.2841H21.8093L20.3369 31.5827ZM22.1977 27.4203H20.9224L22.2615 24.4174H23.5369L22.1977 27.4203ZM23.9253 23.5537H22.6499L23.989 20.5566H25.2644L23.9253 23.5537ZM25.8963 19.1479L25.6528 19.687H24.3774L25.0383 18.203C25.276 17.6696 25.5542 17.1595 25.8731 16.6841H27.4673C26.8354 17.4146 26.3021 18.2377 25.8963 19.1479ZM28.3369 15.8261H26.5166C27.1369 15.0667 27.8615 14.4001 28.6673 13.8493H31.7745C30.505 14.2609 29.334 14.9392 28.3369 15.8261ZM34.3195 12.9798H30.1687C31.5427 12.3305 33.0673 11.9769 34.6441 11.9769H34.7658L34.3195 12.9798Z"
            fill="#14E067"
          />
        </svg>

        <h3 className="text-Grey-600 text-lg font-bold md:text-xl lg:text-2xl">
          Login or sign up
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
            Log in or sign up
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
