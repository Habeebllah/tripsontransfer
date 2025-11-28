import { JSX, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import type { FieldError } from "react-hook-form";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

const generateTimeOptions = () => {
  const times = [];
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 60; j += 30) {
      const hour = i.toString().padStart(2, "0");
      const minute = j.toString().padStart(2, "0");
      times.push(`${hour}:${minute}`);
    }
  }
  return times;
};

export const timeOptions = generateTimeOptions();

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
        <Popover>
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
              {date ? format(date, "PPP") : <span>Select date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={onDateChange}
              initialFocus
              disabled={(date) =>
                date < new Date(new Date().setHours(0, 0, 0, 0))
              }
            />
          </PopoverContent>
        </Popover>

        <Select onValueChange={onTimeChange} value={time}>
          <SelectTrigger
            className={cn(
              "border-Grey-100 bg-Grey-10 min-h-12 w-[28%]!",
              errorMessage ? "border-Red-100 focus:border-Red-100" : "",
              inputClassName,
            )}
          >
            <SelectValue placeholder="00:00 PM" />
          </SelectTrigger>
          <SelectContent>
            {timeOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {errorMessage && (
        <p className="text-Red-100 text-xs md:text-sm">
          {errorMessage.message}
        </p>
      )}
    </div>
  );
}
