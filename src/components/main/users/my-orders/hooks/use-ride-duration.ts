import { useState, useEffect } from "react";
import {
  parse,
  differenceInHours,
  isValid,
  format,
  addMinutes,
} from "date-fns";
import { useDistanceConversion } from "./use-distance-conversion"; 

export function useRideDuration(
  pickupDate: string | undefined,
  pickupTime: string | undefined,
  rideEndsDate: string | undefined,
  rideEndsTime: string | undefined,
  distanceString: string | undefined,
) {
  const [durationHours, setDurationHours] = useState("0");
  const [estimatedArrival, setEstimatedArrival] = useState<string | null>(null);
  const [estimatedMinutes, setEstimatedMinutes] = useState<number | null>(null); // New state for minutes

  // Use the new distance conversion hook
  const { kilometers } = useDistanceConversion(distanceString);

  useEffect(() => {
    if (
      pickupDate &&
      pickupTime &&
      (rideEndsDate || rideEndsTime) &&
      kilometers !== null // Check for kilometers instead of estimatedDistanceInMinutes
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

          // --- New logic for estimated arrival time based on distance ---
          const averageSpeedKmPerHour = 30; // Assuming an average speed of 30 km/h
          const estimatedTravelTimeHours = kilometers / averageSpeedKmPerHour;
          const estimatedTravelTimeMinutes = Math.round(estimatedTravelTimeHours * 60);

          const arrivalDateTime = addMinutes(
            pickupDateTime,
            estimatedTravelTimeMinutes,
          );
          setEstimatedArrival(format(arrivalDateTime, "hh:mm a"));
          setEstimatedMinutes(estimatedTravelTimeMinutes); // Set estimated minutes
          // --- End of new logic ---

        } else {
          setDurationHours("0");
          setEstimatedArrival(null);
          setEstimatedMinutes(null); // Reset minutes
        }
      } catch (error) {
        console.error(
          "Error calculating ride duration or estimated arrival:",
          error,
        );
        setDurationHours("0");
        setEstimatedArrival(null);
        setEstimatedMinutes(null); // Reset minutes
      }
    } else {
      setDurationHours("0");
      setEstimatedArrival(null);
      setEstimatedMinutes(null); // Reset minutes
    }
  }, [
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    kilometers, // Changed dependency
  ]);

  return { durationHours, estimatedArrival, estimatedMinutes }; // Updated return object
}
