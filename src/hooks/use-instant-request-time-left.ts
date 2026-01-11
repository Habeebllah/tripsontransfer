import { useEffect, useState } from "react";

export function parseOfferValidityToSeconds(validity: string) {
  const [amountStr, unit] = validity.split(" ");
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

export default function useInstantRequestTimeLeft(
  storageKey: string,
  durationSeconds: number,
) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isOutstanding, setIsOutstanding] = useState(false);

  useEffect(() => {
    let expiry = localStorage.getItem(storageKey);
    const outstanding = localStorage.getItem(`${storageKey}-outstanding`);

    if (outstanding) {
      setIsOutstanding(true);
    }

    // If no expiry exists, create one
    if (!expiry) {
      const expiresAt = Date.now() + durationSeconds * 1000;
      localStorage.setItem(storageKey, expiresAt.toString());
      expiry = expiresAt.toString();
    }

    const calculateTimeLeft = () => {
      let remaining = Math.floor((Number(expiry) - Date.now()) / 1000);

      if (remaining <= 0) {
        const expiresAt = Date.now() + durationSeconds * 1000;
        localStorage.setItem(storageKey, expiresAt.toString());
        expiry = expiresAt.toString();
        remaining = durationSeconds;
        localStorage.setItem(`${storageKey}-outstanding`, "true");
        setIsOutstanding(true);
      }
      setTimeLeft(remaining);
    };

    calculateTimeLeft();

    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [storageKey, durationSeconds]);

  const formatCountDownTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")} min${mins !== 1 ? "s" : ""} : ${secs
      .toString()
      .padStart(2, "0")} sec${secs !== 1 ? "s" : ""}`;
  };

  return {
    timeLeft,
    isOutstanding,
    isExpired: timeLeft <= 0,
    formatCountDownTime,
  };
}
