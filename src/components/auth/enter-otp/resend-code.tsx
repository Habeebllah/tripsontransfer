import { useState } from "react";
import { showToast } from "@/lib/toast";
import useTimeLeft from "@/hooks/use-time-left";

export default function ResendCode({}: { email: string; phoneNumber: string }) {
  const { timeLeft, setTimeLeft, formatTime } = useTimeLeft(120);
  const [isLoading, setIsLoading] = useState(false);

  const handleCodeResend = async () => {
    try {
      setIsLoading(true);

      setTimeLeft(120);
      showToast("Request Successful");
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
          Didn’t get a code?{" "}
          <button
            type="button"
            disabled={timeLeft > 0 || isLoading}
            onClick={handleCodeResend}
            className="text-Secondary-900 font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Resending..." : "Resend"}
          </button>
        </p>
      ) : (
        <p className="text-Grey-900 text-sm font-normal">
          Resend code in <strong> {formatTime(timeLeft)}</strong>
        </p>
      )}
    </div>
  );
}
