import { useEffect, useState } from "react";

export default function useTimeLeft(initialTime?: number) {
  const [timeLeft, setTimeLeft] = useState(initialTime ?? 0);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatCountDownTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return [
      hrs.toString().padStart(2, "0"),
      mins.toString().padStart(2, "0"),
      secs.toString().padStart(2, "0"),
    ].join(":");
  };

  return {
    timeLeft,
    setTimeLeft,
    formatCountDownTime,
  };
}

export function parseOfferValidityToSeconds(validity: string) {
  const [amountStr, unit] = validity.split(" "); // e.g., ["2", "hours"]
  const amount = Number(amountStr);
  if (isNaN(amount)) return 0;

  switch (unit) {
    case "minute":
    case "minutes":
      return amount * 60;
    case "hour":
    case "hours":
      return amount * 60 * 60;
    case "day":
    case "days":
      return amount * 24 * 60 * 60;
    default:
      return 0;
  }
}
