import { useEffect, useState, useCallback } from "react";

export default function usePersistentCountdown(storageKey: string) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  // Initialize from storage on mount
  useEffect(() => {
    const expiry = localStorage.getItem(storageKey);
    if (expiry) {
      setHasStarted(true);
      const remaining = Math.max(
        0,
        Math.ceil((Number(expiry) - Date.now()) / 1000),
      );
      setTimeLeft(remaining);
    }
  }, [storageKey]);

  const startCountdown = useCallback(
    (duration: number) => {
      const expiry = localStorage.getItem(storageKey);
      // Only set a new expiry if one doesn't exist
      if (!expiry) {
        const expiresAt = Date.now() + duration * 1000;
        localStorage.setItem(storageKey, expiresAt.toString());
        setTimeLeft(duration);
        setHasStarted(true);
      } else {
        // If it exists, just sync the state
        setHasStarted(true);
        const remaining = Math.max(
          0,
          Math.ceil((Number(expiry) - Date.now()) / 1000),
        );
        setTimeLeft(remaining);
      }
    },
    [storageKey],
  );

  useEffect(() => {
    if (!hasStarted) return;
    // If already finished, stop
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      const expiry = localStorage.getItem(storageKey);
      if (!expiry) return;

      const remaining = Math.ceil((Number(expiry) - Date.now()) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        clearInterval(interval);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [hasStarted, timeLeft, storageKey]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const parts = [];
    if (hours > 0) {
      parts.push(String(hours).padStart(2, "0"));
    }
    parts.push(String(minutes).padStart(2, "0"));
    parts.push(String(remainingSeconds).padStart(2, "0"));

    return parts.join(":");
  };

  return {
    timeLeft,
    startCountdown,
    hasFinished: hasStarted && timeLeft <= 0,
    formatDuration,
  };
}
