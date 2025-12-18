"use client";

import { ArrowUpFromDot } from "lucide-react";

type DirectionHUDProps = {
  route?: google.maps.DirectionsRoute;
  from: string;
  to: string;
};

export default function DirectionHUD({ route, from, to }: DirectionHUDProps) {
  if (!route) return null;

  const leg = route.legs[0];
  const step = leg.steps[0];

  return (
    <div className="absolute top-4 left-1/2 z-10 w-[95%] -translate-x-1/2 rounded-2xl bg-[#1A004B] p-4 text-white shadow-lg">
      <div className="flex gap-3">
        <ArrowUpFromDot />

        <div>
          <h4 className="text-lg font-bold">
            {step.instructions.replace(/<[^>]+>/g, "")}
          </h4>

          <p className="text-sm text-gray-300">
            From <strong>{from}</strong>
          </p>
          <p className="text-sm text-gray-300">
            To <strong>{to}</strong>
          </p>

          <p className="mt-2 text-xs text-gray-400">
            {leg.duration?.text} • {leg.distance?.text}
          </p>
        </div>
      </div>
    </div>
  );
}
