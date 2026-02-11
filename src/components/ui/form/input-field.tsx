import { useState, type InputHTMLAttributes, type JSX } from "react";
import { cn } from "@/lib/utils";
import { Eye } from "lucide-react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import Image, { StaticImageData } from "next/image";

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  register?: UseFormRegisterReturn<string>;
  errorMessage?: FieldError;
  inputClassName?: string;
  containerClassName?: string;
  className?: string;
  showLabel?: boolean;
  required?: boolean;
  icon: string | StaticImageData;
  showIcon?: boolean;
  showRenderLabel?: boolean;
  renderLabel?: JSX.Element;
};

export default function InputField({
  label,
  name,
  placeholder,
  register,
  errorMessage,
  type,
  containerClassName,
  inputClassName,
  className,
  showLabel = true,
  required = false,
  showIcon = false,
  icon,
  showRenderLabel = false,
  renderLabel,
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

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
      <div className={cn("relative h-12", containerClassName)}>
        {showIcon && (
          <Image
            src={icon}
            alt=""
            width={18}
            height={18}
            className="absolute top-[45%] left-3.5 -translate-y-1/2"
          />
        )}
        <input
          id={name}
          name={name}
          type={
            type === "password" ? (showPassword ? "text" : "password") : type
          }
          autoComplete={name}
          className={cn(
            "focus:border-Primary-300 focus:ring-Primary-300 border-Grey-100 placeholder:text-Grey-300 bg-Grey-10 disabled:bg-Grey-10 w-full rounded-lg border py-2.5 text-sm focus:outline-none disabled:cursor-not-allowed disabled:text-gray-400 md:text-base",
            inputClassName,
            showIcon ? "pr-10 pl-10" : "px-4",
            errorMessage ? "border-Red-100 focus:border-Red-100" : "",
          )}
          placeholder={placeholder}
          {...register}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            className={`absolute top-[45%] right-3.5 -translate-y-1/2 after:absolute after:top-1/2 after:left-1/2 after:h-full after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:bg-gray-500 after:content-[''] ${
              showPassword ? "after:inline" : "after:hidden"
            }`}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <Eye />
          </button>
        )}
      </div>
      {errorMessage && (
        <p className="text-Red-100 text-xs md:text-sm">
          {errorMessage.message}
        </p>
      )}
    </div>
  );
}
