import { JSX, type InputHTMLAttributes, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { CalendarIcon, ChevronUp, ChevronDown } from "lucide-react";
import type { FieldError } from "react-hook-form";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

type DateTimePickerFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  errorMessage?: FieldError;
  inputClassName?: string;
  className?: string;
  showLabel?: boolean;
  showRenderLabel?: boolean;
  renderLabel?: JSX.Element;
  required?: boolean;
  date: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  time: string | undefined;
  onTimeChange: (time: string) => void;
  name: string;
};

export default function DateTimePickerField({
  label,
  name,
  errorMessage,
  inputClassName,
  className,
  showLabel = true,
  required = false,
  date,
  onDateChange,
  time,
  onTimeChange,
  showRenderLabel = false,
  renderLabel,
}: DateTimePickerFieldProps) {
  const { t } = useTranslation();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  const [selectedHour, setSelectedHour] = useState(12);
  const [selectedMinute, setSelectedMinute] = useState(0);
  const [ampm, setAmpm] = useState("AM");

  useEffect(() => {
    if (time) {
      const [timePart, ampmPart] = time.split(" ");
      const [hour, minute] = timePart.split(":").map(Number);

      let adjustedHour = hour;
      if (ampmPart === "PM" && hour !== 12) {
        adjustedHour += 12;
      } else if (ampmPart === "AM" && hour === 12) {
        adjustedHour = 0;
      }

      setSelectedHour(adjustedHour);
      setSelectedMinute(minute);
      setAmpm(ampmPart);
    } else {
      const now = new Date();
      let currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      let initialAmpm = "AM";
      if (currentHour >= 12) {
        initialAmpm = "PM";
        if (currentHour > 12) {
          currentHour -= 12;
        }
      } else if (currentHour === 0) {
        currentHour = 12;
      }

      setSelectedHour(currentHour);
      setSelectedMinute(Math.round(currentMinute / 5) * 5); // Round to nearest 5 minutes
      setAmpm(initialAmpm);
    }
  }, [time]);

  const handleDateChange = (newDate: Date | undefined) => {
    onDateChange(newDate);
    setIsCalendarOpen(false); // Close calendar
    setIsTimePickerOpen(true); // Open time picker
  };

  const handleHourChange = (increment: number) => {
    setSelectedHour((prev) => {
      const newHour = prev + increment;
      if (newHour > 12) return 1;
      if (newHour < 1) return 12;
      return newHour;
    });
  };

  const handleMinuteChange = (increment: number) => {
    setSelectedMinute((prev) => {
      const newMinute = prev + increment;
      if (newMinute >= 60) return 0;
      if (newMinute < 0) return 55;
      return newMinute;
    });
  };

  const handleDoneClick = () => {
    let hour24 = selectedHour;
    if (ampm === "PM" && selectedHour !== 12) {
      hour24 += 12;
    } else if (ampm === "AM" && selectedHour === 12) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      hour24 = 0;
    }

    const formattedTime = `${selectedHour.toString().padStart(2, "0")}:${selectedMinute.toString().padStart(2, "0")} ${ampm}`;
    onTimeChange(formattedTime);
    setIsTimePickerOpen(false);
  };

  return (
    <div className={cn("flex flex-col gap-y-1.5", className)}>
      {showLabel && (
        <label
          htmlFor={name}
          className="flex-between w-full text-sm font-medium"
        >
          <span>
            {label}{" "}
            {required && (
              <span className="text-xs text-red-500 md:text-sm">*</span>
            )}
          </span>
          {showRenderLabel && renderLabel}
        </label>
      )}
      <div className="flex w-full gap-2">
        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "border-Grey-100 bg-Grey-10 h-12 w-[68%] justify-start text-left font-normal",
                !date && "text-muted-foreground",
                errorMessage ? "border-Red-100 focus:border-Red-100" : "",
                inputClassName,
              )}
            >
              <CalendarIcon className="h-4 w-4" />
              {date ? (
                format(date, "PPP")
              ) : (
                <span>{t("ride_pick_up_date")}</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateChange}
              initialFocus
              disabled={(date) =>
                date < new Date(new Date().setHours(0, 0, 0, 0))
              }
            />
          </PopoverContent>
        </Popover>

        <Popover open={isTimePickerOpen} onOpenChange={setIsTimePickerOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "border-Grey-100 bg-Grey-10 h-12 w-[28%] justify-start text-left font-normal",
                !time && "text-muted-foreground",
                errorMessage ? "border-Red-100 focus:border-Red-100" : "",
                inputClassName,
              )}
            >
              {time ? time : <span>{t("ride_pick_up_time")}</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <div className="flex flex-col p-4">
              <div className="flex gap-2">
                {/* Hour Selector */}
                <div className="flex flex-col items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleHourChange(1)}
                  >
                    <ChevronUp />
                  </Button>
                  <span className="text-2xl font-bold">
                    {selectedHour.toString().padStart(2, "0")}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleHourChange(-1)}
                  >
                    <ChevronDown />
                  </Button>
                </div>

                {/* Minute Selector */}
                <div className="flex flex-col items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMinuteChange(5)}
                  >
                    <ChevronUp />
                  </Button>
                  <span className="text-2xl font-bold">
                    {selectedMinute.toString().padStart(2, "0")}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMinuteChange(-5)}
                  >
                    <ChevronDown />
                  </Button>
                </div>

                {/* AM/PM Selector */}
                <div className="flex flex-col items-center justify-center">
                  <Button
                    variant={ampm === "AM" ? "default" : "outline"}
                    onClick={() => setAmpm("AM")}
                    className="bg-Secondary-900 h-10 w-16 text-white uppercase"
                  >
                    {t("ride_pick_up_am")}
                  </Button>
                  <Button
                    variant={ampm === "PM" ? "default" : "outline"}
                    onClick={() => setAmpm("PM")}
                    className="bg-Secondary-900 h-10 w-16 text-white uppercase"
                  >
                    {t("ride_pick_up_pm")}
                  </Button>
                </div>
              </div>
              <Button
                onClick={handleDoneClick}
                className="bg-Secondary-900 mt-4"
              >
                {t("ride_pick_up_done_text")}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      {errorMessage && (
        <p className="text-Red-100 text-xs md:text-sm">
          {errorMessage.message}
        </p>
      )}
    </div>
  );
}
