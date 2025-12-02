"use client";

import { createContext, use, useState, ReactNode, useEffect } from "react";

interface KidsSeats {
  infant: number;
  convertible: number;
  booster: number;
}

// VehicleCategory is assumed to be globally available from ride.d.ts
const DEFAULT_VEHICLE_CATEGORY: VehicleCategory = {
  id: -1,
  name: "Economy",
  no_of_passengers: 0,
  no_of_bags: 0,
  min_estimated_price_per_km: "0",
  max_estimated_price_per_km: "0",
  description: "",
  created_at: "",
  updated_at: "",
};

interface BookingContextType {
  from: string;
  to: string;
  vehicleCategory: VehicleCategory;
  vehicleCategoryId: number | undefined;
  price: number;
  adults: number;
  kids: KidsSeats;
  luggage: number;
  pickupDate: string;
  pickupTime: string;
  rideEndsDate: string;
  rideEndsTime: string;
  comment: string;
  flightNumber: string;
  nameOnSign: string;
  additionalComment: string;
  distance: string;
  setFrom: (from: string) => void;
  setTo: (to: string) => void;
  setVehicleCategory: (category: VehicleCategory) => void;
  setVehicleCategoryId: (id: number | undefined) => void;
  setPrice: (price: number) => void;
  setAdults: (adults: number) => void;
  setKids: (kids: KidsSeats) => void;
  setLuggage: (luggage: number) => void;
  setPickupDate: (date: string) => void;
  setPickupTime: (time: string) => void;
  setRideEndsDate: (date: string) => void;
  setRideEndsTime: (time: string) => void;
  setComment: (comment: string) => void;
  setFlightNumber: (flightNumber: string) => void;
  setNameOnSign: (nameOnSign: string) => void;
  setAdditionalComment: (additionalComment: string) => void;
  setDistance: (distance: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "bookingData";

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategory>(
    DEFAULT_VEHICLE_CATEGORY,
  );
  const [vehicleCategoryId, setVehicleCategoryId] = useState<
    number | undefined
  >(undefined);
  const [price, setPrice] = useState(0);
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState<KidsSeats>({
    infant: 0,
    convertible: 0,
    booster: 0,
  });
  const [luggage, setLuggage] = useState(1);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [rideEndsDate, setRideEndsDate] = useState("");
  const [rideEndsTime, setRideEndsTime] = useState("");
  const [comment, setComment] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [nameOnSign, setNameOnSign] = useState("");
  const [additionalComment, setAdditionalComment] = useState("");
  const [distance, setDistance] = useState("");

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        console.log("Booking data loaded from localStorage:", parsedData);
        setFrom(parsedData.from || "");
        setTo(parsedData.to || "");
        setVehicleCategory(
          parsedData.vehicleCategory || DEFAULT_VEHICLE_CATEGORY,
        ); // Use default if undefined
        setVehicleCategoryId(parsedData.vehicleCategoryId || undefined);
        setPrice(parsedData.price || 0);
        setAdults(parsedData.adults || 1);
        setKids(parsedData.kids || { infant: 0, convertible: 0, booster: 0 });
        setLuggage(parsedData.luggage || 1);
        setPickupDate(parsedData.pickupDate || "");
        setPickupTime(parsedData.pickupTime || "");
        setRideEndsDate(parsedData.rideEndsDate || "");
        setRideEndsTime(parsedData.rideEndsTime || "");
        setComment(parsedData.comment || "");
        setFlightNumber(parsedData.flightNumber || "");
        setNameOnSign(parsedData.nameOnSign || "");
        setAdditionalComment(parsedData.additionalComment || "");
        setDistance(parsedData.distance || "");
      } else {
        console.log("No booking data found in localStorage.");
      }
    } catch (error) {
      console.error("Failed to load booking data from local storage", error);
    }
  }, []);

  useEffect(() => {
    try {
      const dataToStore = {
        from,
        to,
        vehicleCategory,
        vehicleCategoryId,
        price,
        adults,
        kids,
        luggage,
        pickupDate,
        pickupTime,
        rideEndsDate,
        rideEndsTime,
        comment,
        flightNumber,
        nameOnSign,
        additionalComment,
        distance,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToStore));
      console.log("Booking data saved to localStorage:", dataToStore);
    } catch (error) {
      console.error("Failed to save booking data to local storage", error);
    }
  }, [
    from,
    to,
    vehicleCategory,
    vehicleCategoryId,
    price,
    adults,
    kids,
    luggage,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    comment,
    flightNumber,
    nameOnSign,
    additionalComment,
    distance,
  ]);

  return (
    <BookingContext.Provider
      value={{
        from,
        to,
        vehicleCategory,
        vehicleCategoryId,
        price,
        adults,
        kids,
        luggage,
        pickupDate,
        pickupTime,
        rideEndsDate,
        rideEndsTime,
        comment,
        flightNumber,
        nameOnSign,
        additionalComment,
        setFrom,
        setTo,
        setVehicleCategory,
        setVehicleCategoryId,
        setPrice,
        setAdults,
        setKids,
        setLuggage,
        setPickupDate,
        setPickupTime,
        setRideEndsDate,
        setRideEndsTime,
        setComment,
        setFlightNumber,
        setNameOnSign,
        setAdditionalComment,
        distance,
        setDistance,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = use(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
};
