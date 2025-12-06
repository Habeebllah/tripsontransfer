"use client";

import { createContext, use, ReactNode } from "react";

interface CarrierContextType {
  vehicles?: CarrierVehicleList[];
}

const CarrierContext = createContext<CarrierContextType | undefined>(undefined);

type CarrierProviderProps = {
  children: ReactNode;
  vehicles?: CarrierBrowseVehicleResponse;
};

export const CarrierProvider = ({
  children,
  vehicles,
}: CarrierProviderProps) => {
  
  const value: CarrierContextType = {
    vehicles: vehicles?.results,
  };

  return (
    <CarrierContext.Provider value={value}>{children}</CarrierContext.Provider>
  );
};

export const useCarrier = () => {
  const context = use(CarrierContext);
  if (context === undefined) {
    throw new Error("useCarrier must be used within a CarrierProvider");
  }
  return context;
};
