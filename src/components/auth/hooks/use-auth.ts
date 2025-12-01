import { useState } from "react";

export type AuthOption = "choose" | "email" | "phone" | "verify";

export default function useAuth() {
  const [step, setStep] = useState<AuthOption>("choose");
  const [email, setEmail] = useState<string | undefined>(undefined);
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>(undefined);

  const resetStep = () => {
    setStep("choose");
    setEmail(undefined);
    setPhoneNumber(undefined);
  };

  return {
    setStep,
    step,
    email,
    setEmail,
    phoneNumber,
    setPhoneNumber,
    resetStep,
  };
}
