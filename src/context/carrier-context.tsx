"use client";

import { createContext, use, ReactNode } from "react";

interface CarrierContextType {
  vehicles?: CarrierVehicleList[];
  drivers?: CarrierVehicleDriver[];
}

const CarrierContext = createContext<CarrierContextType | undefined>(undefined);

type CarrierProviderProps = {
  children: ReactNode;
  vehicles?: CarrierBrowseVehicleResponse;
  drivers?: CarrierVehicleDriverResponse;
};

export const CarrierProvider = ({
  children,
  vehicles,
  drivers
}: CarrierProviderProps) => {
  const value: CarrierContextType = {
    vehicles: vehicles?.results,
    drivers: drivers?.results,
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
