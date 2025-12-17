import { useState } from "react";
import { showToast } from "@/lib/toast";
import useTimeLeft from "@/hooks/use-time-left";
import { sendOTPAction, sendPhoneOTPAction } from "@/lib/actions/auth.action";
import { handleError, handleSuccess } from "@/helpers/status";
import { useTranslation } from "react-i18next";

export default function ResendCode({
  email,
  phoneNumber,
  resetOtpForm,
}: {
  email: string;
  phoneNumber: string;
  resetOtpForm: () => void;
}) {
  const { t } = useTranslation();

  const {
    timeLeft,
    setTimeLeft,
    formatCountDownTime: formatTime,
  } = useTimeLeft(120);
  const [isLoading, setIsLoading] = useState(false);

  const handleCodeResend = async (userEmail: string) => {
    resetOtpForm();
    setIsLoading(true);
    try {
      if (email.length > 0) {
        const rsp = await sendOTPAction({ email: userEmail });
        if (rsp?.error) {
          handleError(rsp?.message);
        } else {
          handleSuccess("OTP Sent Successful");
          setTimeLeft(120);
        }
      }
      if (phoneNumber.length > 0) {
        const rsp = await sendPhoneOTPAction({ phone: phoneNumber });
        if (rsp?.error) {
          handleError(rsp?.message);
        } else {
          handleSuccess("OTP Sent Successful");
          setTimeLeft(120);
        }
      }
    } catch {
      showToast("Something went wrong", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-1 text-center text-sm">
      {timeLeft === 0 ? (
        <p className="text-Grey-900 text-sm">
          {t("resend_otp_email")}{" "}
          <button
            type="button"
            disabled={timeLeft > 0 || isLoading}
            onClick={() => handleCodeResend(email)}
            className="text-Secondary-900 font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Resending..." : "Resend"}
          </button>
        </p>
      ) : (
        <p className="text-Grey-900 text-sm font-normal">
          {t("resend_otp_code")} <strong> {formatTime(timeLeft)}</strong>
        </p>
      )}
    </div>
  );
}
