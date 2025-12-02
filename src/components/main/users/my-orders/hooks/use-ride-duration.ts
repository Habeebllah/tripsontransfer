import { useState, useEffect } from "react";
import { parse, differenceInHours, isValid } from "date-fns";

export function useRideDuration(
  pickupDate: string | undefined,
  pickupTime: string | undefined,
  rideEndsDate: string | undefined,
  rideEndsTime: string | undefined,
) {
  const [durationHours, setDurationHours] = useState("0");

  useEffect(() => {
    if (
      pickupDate &&
      pickupTime &&
      rideEndsDate &&
      rideEndsTime
    ) {
      try {
        // Combine date and time strings for parsing
        const pickupDateTimeString = `${pickupDate} ${pickupTime}`;
        const rideEndsDateTimeString = `${rideEndsDate} ${rideEndsTime}`;

        // Parse date-time strings into Date objects
        const pickupDateTime = parse(pickupDateTimeString, "yyyy-MM-dd HH:mm", new Date());
        const rideEndsDateTime = parse(rideEndsDateTimeString, "yyyy-MM-dd HH:mm", new Date());

        if (isValid(pickupDateTime) && isValid(rideEndsDateTime)) {
          const duration = differenceInHours(rideEndsDateTime, pickupDateTime);
          setDurationHours(duration.toString());
        } else {
          setDurationHours("0");
        }
      } catch (error) {
        console.error("Error calculating ride duration:", error);
        setDurationHours("0");
      }
    } else {
      setDurationHours("0");
    }
  }, [pickupDate, pickupTime, rideEndsDate, rideEndsTime]);

  return durationHours;
}
