"use client";

import { DUMMYDISTANCE } from "@/mocks/constants";
import { createContext, use, useState, ReactNode, useEffect } from "react";

interface KidsSeats {
  infant: number;
  convertible: number;
  booster: number;
}

const DEFAULT_VEHICLE_CATEGORY: VehicleCategory = {
  id: -1,
  name: "Economy",
  country: "US",
  country_display: "United States",
  currency: "USD",
  currency_display: "US Dollar ($)",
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
  packageType: string;
  flightNumber: string;
  nameOnSign: string;
  additionalComment: string;
  distance: string;
  duration: string;
  isInstant: boolean;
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
  setPackageType: (packageType: string) => void;
  setFlightNumber: (flightNumber: string) => void;
  setNameOnSign: (nameOnSign: string) => void;
  setAdditionalComment: (additionalComment: string) => void;
  setDistance: (distance: string) => void;
  setDuration: (duration: string) => void;

  setIsInstant: (state: boolean) => void;
  resetBookingProvider: () => void;

  vehicleCategories?: VehicleCategory[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "bookingData";

type BookingProviderProps = {
  children: ReactNode;
  vehicleCategories?: VehicleCateoryResponse;
};

export const BookingProvider = ({
  children,
  vehicleCategories,
}: BookingProviderProps) => {
  const getInitialBookingState = () => {
    if (typeof window !== "undefined") {
      const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedData) {
        try {
          const parsedData = JSON.parse(storedData);
          return {
            from: parsedData.from || "",
            to: parsedData.to || "",
            vehicleCategory:
              parsedData.vehicleCategory || DEFAULT_VEHICLE_CATEGORY,
            vehicleCategoryId: parsedData.vehicleCategoryId || undefined,
            price: parsedData.price || 0,
            adults: parsedData.adults || 1,
            kids: parsedData.kids || { infant: 0, convertible: 0, booster: 0 },
            luggage: parsedData.luggage || 1,
            pickupDate: parsedData.pickupDate || "",
            pickupTime: parsedData.pickupTime || "",
            rideEndsDate: parsedData.rideEndsDate || "",
            rideEndsTime: parsedData.rideEndsTime || "",
            comment: parsedData.comment || "",
            packageType: parsedData.packageType || "",
            flightNumber: parsedData.flightNumber || "",
            nameOnSign: parsedData.nameOnSign || "",
            additionalComment: parsedData.additionalComment || "",
            distance: parsedData.distance || "",
            duration: parsedData.duration || "",
          };
        } catch (error) {
          console.error(
            "Failed to parse booking data from local storage",
            error,
          );
        }
      }
    }
    console.log(
      "No booking data found in localStorage or window is undefined.",
    );
    return {
      from: "",
      to: "",
      vehicleCategory: DEFAULT_VEHICLE_CATEGORY,
      vehicleCategoryId: undefined,
      price: 0,
      adults: 1,
      kids: { infant: 0, convertible: 0, booster: 0 },
      luggage: 1,
      pickupDate: "",
      pickupTime: "",
      rideEndsDate: "",
      rideEndsTime: "",
      comment: "",
      packageType: "",
      flightNumber: "",
      nameOnSign: "",
      additionalComment: "",
      distance: DUMMYDISTANCE,
      duration: "",
      isInstant: false,
    };
  };

  const initialBookingState = getInitialBookingState();

  const [from, setFrom] = useState(initialBookingState.from);
  const [to, setTo] = useState(initialBookingState.to);
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategory>(
    initialBookingState.vehicleCategory,
  );
  const [vehicleCategoryId, setVehicleCategoryId] = useState<
    number | undefined
  >(initialBookingState.vehicleCategoryId);
  const [price, setPrice] = useState(initialBookingState.price);
  const [adults, setAdults] = useState(initialBookingState.adults);
  const [kids, setKids] = useState<KidsSeats>(initialBookingState.kids);
  const [luggage, setLuggage] = useState(initialBookingState.luggage);
  const [pickupDate, setPickupDate] = useState(initialBookingState.pickupDate);
  const [pickupTime, setPickupTime] = useState(initialBookingState.pickupTime);
  const [rideEndsDate, setRideEndsDate] = useState(
    initialBookingState.rideEndsDate,
  );
  const [rideEndsTime, setRideEndsTime] = useState(
    initialBookingState.rideEndsTime,
  );
  const [comment, setComment] = useState(initialBookingState.comment);
  const [packageType, setPackageType] = useState(
    initialBookingState.packageType,
  );
  const [flightNumber, setFlightNumber] = useState(
    initialBookingState.flightNumber,
  );
  const [nameOnSign, setNameOnSign] = useState(initialBookingState.nameOnSign);
  const [additionalComment, setAdditionalComment] = useState(
    initialBookingState.additionalComment,
  );
  const [distance, setDistance] = useState(initialBookingState.distance);
  const [duration, setDuration] = useState(initialBookingState.duration);
  const [isInstant, setIsInstant] = useState(false);

  const resetBookingProvider = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      console.log("Booking data cleared from localStorage.");
      const defaultState = getInitialBookingState();
      setFrom(defaultState.from);
      setTo(defaultState.to);
      setVehicleCategory(defaultState.vehicleCategory);
      setVehicleCategoryId(defaultState.vehicleCategoryId);
      setPrice(defaultState.price);
      setAdults(defaultState.adults);
      setKids(defaultState.kids);
      setLuggage(defaultState.luggage);
      setPickupDate(defaultState.pickupDate);
      setPickupTime(defaultState.pickupTime);
      setRideEndsDate(defaultState.rideEndsDate);
      setRideEndsTime(defaultState.rideEndsTime);
      setComment(defaultState.comment);
      setPackageType(defaultState.packageType);
      setFlightNumber(defaultState.flightNumber);
      setNameOnSign(defaultState.nameOnSign);
      setAdditionalComment(defaultState.additionalComment);
      setDistance(defaultState.distance);
      setDuration(defaultState.duration);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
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
          packageType,
          flightNumber,
          nameOnSign,
          additionalComment,
          distance,
          duration,
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToStore));
        console.log("Booking data saved to localStorage:", dataToStore);
      } catch (error) {
        console.error("Failed to save booking data to local storage", error);
      }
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
    packageType,
    flightNumber,
    nameOnSign,
    additionalComment,
    distance,
    duration,
  ]);

  const value: BookingContextType = {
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
    packageType,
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
    setPackageType,
    setFlightNumber,
    setNameOnSign,
    setAdditionalComment,
    distance,
    duration,
    setDistance,
    setDuration,
    resetBookingProvider,
    isInstant,
    setIsInstant,

    vehicleCategories: vehicleCategories?.results,
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = use(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
};
