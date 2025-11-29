"use client";

import React from "react";
import { APIProvider } from "@vis.gl/react-google-maps";

interface ProviderProps {
  children: React.ReactNode;
}

export default function MapProvider({ children }: ProviderProps) {
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}>
      {children}
    </APIProvider>
  );
}
