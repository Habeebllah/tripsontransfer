import { useState, useEffect } from "react";
import {
  parse,
  differenceInHours,
  isValid,
  format,
  addMinutes,
} from "date-fns";

export function useRideDuration(
  pickupDate: string | undefined,
  pickupTime: string | undefined,
  rideEndsDate: string | undefined,
  rideEndsTime: string | undefined,
  estimatedDistanceInMinutes: number | undefined,
) {
  const [durationHours, setDurationHours] = useState("0");
  const [estimatedArrival, setEstimatedArrival] = useState<string | null>(null);
  const [distance, setDistance] = useState<string | null>(null);

  useEffect(() => {
    if (
      pickupDate &&
      pickupTime &&
      (rideEndsDate || rideEndsTime) &&
      estimatedDistanceInMinutes !== undefined
    ) {
      try {
        // Combine date and time strings for parsing
        const pickupDateTimeString = `${pickupDate} ${pickupTime}`;
        const rideEndsDateTimeString = `${rideEndsDate} ${rideEndsTime}`;

        // Parse date-time strings into Date objects
        const pickupDateTime = parse(
          pickupDateTimeString,
          "yyyy-MM-dd HH:mm",
          new Date(),
        );
        const rideEndsDateTime = parse(
          rideEndsDateTimeString,
          "yyyy-MM-dd HH:mm",
          new Date(),
        );

        if (isValid(pickupDateTime) && isValid(rideEndsDateTime)) {
          const duration = differenceInHours(rideEndsDateTime, pickupDateTime);
          setDurationHours(duration.toString());

          // Calculate estimated arrival time
          const arrivalDateTime = addMinutes(
            pickupDateTime,
            estimatedDistanceInMinutes,
          );
          setEstimatedArrival(format(arrivalDateTime, "hh:mm a"));

          // Set distance (assuming estimatedDistanceInMinutes represents distance in minutes, e.g., 32m)
          setDistance(`(${estimatedDistanceInMinutes}m)`);
        } else {
          setDurationHours("0");
          setEstimatedArrival(null);
          setDistance(null);
        }
      } catch (error) {
        console.error(
          "Error calculating ride duration or estimated arrival:",
          error,
        );
        setDurationHours("0");
        setEstimatedArrival(null);
        setDistance(null);
      }
    } else {
      setDurationHours("0");
      setEstimatedArrival(null);
      setDistance(null);
    }
  }, [
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    estimatedDistanceInMinutes,
  ]);

  return { durationHours, estimatedArrival, distance };
}
