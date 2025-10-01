import { TextareaHTMLAttributes } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  register?: UseFormRegisterReturn<string>;
  errorMessage?: FieldError;
  inputClassName?: string;
  className?: string;
  showLabel?: boolean;
  required?: boolean;
};

export default function TextAreaField({
  label,
  name,
  placeholder,
  register,
  errorMessage,
  inputClassName,
  className,
  showLabel = true,
  required = false,
  ...props
}: TextAreaFieldProps) {
  return (
    <div className={cn("flex flex-col gap-y-1.5", className)}>
      {showLabel && (
        <label htmlFor={name} className="text-sm font-medium">
          {label}{" "}
          {required && (
            <span className="text-xs text-red-500 md:text-sm">*</span>
          )}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        autoComplete={name}
        className={cn(
          "focus:border-Primary-300 focus:ring-Primary-300 w-full rounded-lg border border-Grey-100 px-5 py-2.5 placeholder:text-Grey-300 bg-Grey-10 focus:outline-none disabled:bg-gray-600 disabled:text-gray-400",
          inputClassName,
          errorMessage ? "border-Red-100 focus:border-Red-100" : "",
        )}
        placeholder={placeholder}
        {...register}
        {...props}
      />
      {errorMessage && (
        <p className="text-xs text-Red-100 md:text-sm">
          {errorMessage.message}
        </p>
      )}
    </div>
  );
}
