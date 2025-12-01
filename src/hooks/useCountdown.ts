import { useState, useEffect } from "react";

interface Countdown {
  hours: number;
  minutes: number;
  seconds: number;
}

const useCountdown = (targetDate: Date): Countdown => {
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft: Countdown = {
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  return timeLeft;
};

export default useCountdown;
