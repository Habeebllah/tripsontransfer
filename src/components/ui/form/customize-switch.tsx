"use client";

import { cn } from "@/lib/utils";

interface CustomizeSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}

const CustomizeSwitch: React.FC<CustomizeSwitchProps> = ({
  isOn,
  onToggle,
}) => {
  return (
    <div
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full",
        isOn ? "bg-Primary-300" : "bg-Grey-50",
      )}
    >
      <span
        className={cn(
          "flex h-4 w-4 transform items-center justify-center rounded-full bg-white text-center transition-transform duration-200 ease-in-out",
          isOn ? "translate-x-6" : "translate-x-1",
        )}
      />
    </div>
  );
};

export default CustomizeSwitch;
