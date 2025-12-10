import { useEffect, useState } from "react";

export default function useTimeLeft(time?: number) {
  const [timeLeft, setTimeLeft] = useState(time || 0);

  useEffect(() => {
    // Start countdown timer
    const timer = setInterval(() => {
      if (timeLeft > 0) {
        setTimeLeft((prevTime) => prevTime - 1);
      }
    }, 1000);

    // Cleanup timer
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Convert remaining seconds to minutes and seconds format
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  return {
    timeLeft,
    setTimeLeft,
    formatTime,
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
