"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { useApplication, DistanceUnit } from "@/context/application-context";
import { Check, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function DistanceModal() {
  const { t } = useTranslation();
  const { distanceUnit, setDistanceUnit } = useApplication();

  const handleUnitChange = (unit: string) => {
    setDistanceUnit(unit as DistanceUnit);
  };

  return (
    <Dialog>
      <DialogTrigger className="flex-center text-sm font-semibold sm:text-base">
        <span>{distanceUnit}</span> <ChevronDown className="size-4" />
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">
            {t("header_distance_title")}
          </DialogTitle>
        </DialogHeader>
        <div className="col-start w-full gap-6 p-5">
          {["km", "mi"].map((unit, idx) => (
            <DialogClose
              key={idx}
              className="flex-between w-full cursor-pointer rounded-lg p-2"
              onClick={() => handleUnitChange(unit)}
            >
              <span>{unit}</span>
              {distanceUnit === unit && <Check className="size-4" />}
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
