"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useBooking } from "@/context/booking-context";
import BaseButton from "@/components/ui/buttons/base-button";

interface KidsSeatModalProps {
  children: React.ReactNode;
}

export default function KidsSeatModal({ children }: KidsSeatModalProps) {
  const { kids, setKids } = useBooking();
  const [open, setOpen] = useState(false);
  const [infant, setInfant] = useState(kids.infant);
  const [convertible, setConvertible] = useState(kids.convertible);
  const [booster, setBooster] = useState(kids.booster);

  useEffect(() => {
    setInfant(kids.infant);
    setConvertible(kids.convertible);
    setBooster(kids.booster);
  }, [kids]);

  const handleSave = () => {
    setKids({ infant, convertible, booster });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[89vh] overflow-auto p-2! sm:max-w-106.25 md:p-6!">
        <DialogHeader>
          <DialogTitle className="text-start!">Kids</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Infant Carrier */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                className="size-6 md:size-14"
                src="/svgs/infant.svg"
                alt="Infant carrier"
                width={56}
                height={56}
              />
              <div>
                <p className="text-sm font-medium sm:text-base">
                  Infant carrier
                </p>
                <p className="text-xs text-gray-500 sm:text-sm">
                  Up to 10 kg, 6 months
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setInfant(Math.max(0, infant - 1))}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
                disabled={infant === 0}
              >
                <Minus />
              </Button>
              <span className="bg-Grey-10 border-Grey-100 flex size-12 items-center justify-center rounded-lg border text-center">
                {infant}
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setInfant(infant + 1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>

          {/* Convertible Seat */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                className="size-6 md:size-14"
                src="/svgs/convertable.svg"
                alt="Convertible seat"
                width={56}
                height={56}
              />
              <div>
                <p className="text-sm font-medium sm:text-base">
                  Convertible seat
                </p>
                <p className="text-xs text-gray-500 sm:text-sm">
                  9-10 kg, 0-7 years
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setConvertible(Math.max(0, convertible - 1))}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
                disabled={convertible === 0}
              >
                <Minus />
              </Button>
              <span className="bg-Grey-10 border-Grey-100 flex size-12 items-center justify-center rounded-lg border text-center">
                {convertible}
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setConvertible(convertible + 1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>

          {/* Booster Seat */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                className="size-6 md:size-14"
                src="/svgs/booster.svg"
                alt="Booster seat"
                width={56}
                height={56}
              />
              <div>
                <p className="text-sm font-medium sm:text-base">Booster seat</p>
                <p className="text-xs text-gray-500 sm:text-sm">
                  22-36 kg, 6-12 years
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setBooster(Math.max(0, booster - 1))}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
                disabled={booster === 0}
              >
                <Minus />
              </Button>
              <span className="bg-Grey-10 border-Grey-100 flex size-12 items-center justify-center rounded-lg border text-center">
                {booster}
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setBooster(booster + 1)}
                className="border-Grey-900 bg-Grey-900 flex size-6 items-center justify-center rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>
        </div>
        <BaseButton
          type="button"
          onClick={handleSave}
          className="border-Grey-900! bg-Grey-900! w-full"
        >
          Done
        </BaseButton>
      </DialogContent>
    </Dialog>
  );
}
