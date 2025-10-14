"use client";

import { createContext, use, useState, ReactNode } from "react";

interface KidsSeats {
  infant: number;
  convertible: number;
  booster: number;
}

interface BookingContextType {
  from: string;
  to: string;
  vehicleCategory: string;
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
  setFrom: (from: string) => void;
  setTo: (to: string) => void;
  setVehicleCategory: (category: string) => void;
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
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [vehicleCategory, setVehicleCategory] = useState("");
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

  return (
    <BookingContext.Provider
      value={{
        from,
        to,
        vehicleCategory,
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
