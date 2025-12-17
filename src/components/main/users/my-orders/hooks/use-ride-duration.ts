import { useEffect, useState } from "react";
import { isValid, format, addMinutes, differenceInMinutes } from "date-fns";
import { useDistanceConversion } from "./use-distance-conversion";

export function useRideDuration(
  pickupDate: string,
  pickupTime: string,
  distanceString: string | undefined,
  rideEndsDate?: string,
  rideEndsTime?: string,
) {
  const [durationHours, setDurationHours] = useState("0");
  const [estimatedArrival, setEstimatedArrival] = useState<string | null>(null);
  const [estimatedMinutes, setEstimatedMinutes] = useState<number | null>(null);

  const { kilometers } = useDistanceConversion(distanceString);

  const parseTimeTo24h = (time: string) => {
    const [clock, modifier] = time.split(" ");
    // eslint-disable-next-line prefer-const
    let [hrs, mins] = clock.split(":").map(Number);

    if (modifier === "PM" && hrs !== 12) hrs += 12;
    if (modifier === "AM" && hrs === 12) hrs = 0;

    return { hrs, mins };
  };

  useEffect(() => {
    // Reset if no pickup
    if (!pickupDate || !pickupTime) {
      setDurationHours("0");
      setEstimatedArrival(null);
      setEstimatedMinutes(null);
      return;
    }

    try {
      //
      // --------------------------------------------------
      // 1️⃣ BUILD PICKUP DATETIME
      // --------------------------------------------------
      //
      const pickup = new Date(pickupDate);

      const { hrs: pH, mins: pM } = parseTimeTo24h(pickupTime);
      pickup.setHours(pH, pM, 0, 0);

      if (!isValid(pickup)) {
        setDurationHours("0");
        setEstimatedArrival(null);
        setEstimatedMinutes(null);
        return;
      }

      //
      // ----------------------------------------------------------------
      // 2️⃣ CHECK FOR RIDE-END MODE — overrides normal distance mode
      // ----------------------------------------------------------------
      //
      if (rideEndsDate && rideEndsTime) {
        const rideEnd = new Date(rideEndsDate);

        const { hrs: rH, mins: rM } = parseTimeTo24h(rideEndsTime);
        rideEnd.setHours(rH, rM, 0, 0);

        if (isValid(rideEnd)) {
          const diffMinRaw = differenceInMinutes(rideEnd, pickup);

          // Prevent negative minutes
          const diffMin = Math.max(0, diffMinRaw);

          const hours = (diffMin / 60).toFixed(2);

          setDurationHours(hours);
          setEstimatedMinutes(diffMin);
          setEstimatedArrival(format(rideEnd, "hh:mm a"));
          return;
        }
      }

      //
      // --------------------------------------------------
      // 3️⃣ NORMAL MODE — CALCULATE BASED ON DISTANCE
      // --------------------------------------------------
      //
      if (kilometers != null) {
        const avgSpeed = 30;
        const totalMinutes = Math.round((kilometers / avgSpeed) * 60);
        const arrival = addMinutes(pickup, totalMinutes);

        setEstimatedMinutes(totalMinutes);
        setEstimatedArrival(format(arrival, "hh:mm a"));
        setDurationHours((totalMinutes / 60).toFixed(2));
      }
    } catch (err) {
      console.log("🚀 ~ useRideDuration ~ err:", err);
      setDurationHours("0");
      setEstimatedArrival(null);
      setEstimatedMinutes(null);
    }
  }, [pickupDate, pickupTime, kilometers, rideEndsDate, rideEndsTime]);

  return { durationHours, estimatedArrival, estimatedMinutes };
}
