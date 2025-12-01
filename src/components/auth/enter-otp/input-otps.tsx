import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";

const MAX_LENGTH = 6;

type InputOTPsProps = {
  name?: string;
  register?: UseFormRegisterReturn<string>;
  errorMessage?: FieldError;
  onComplete?: () => void;
  disabled?:boolean
};

export default function InputOTPs({
  name,
  register,
  errorMessage,
  onComplete,
  disabled
}: InputOTPsProps) {
  const handleChange = (value: string) => {
    register?.onChange({ target: { name: register?.name || name, value } });
    if (value.length === MAX_LENGTH) {
      onComplete?.();
    }
  };

  return (
    <div className="space-y-1.5">
      <input type="hidden" name={register?.name || name} {...register} />

      <InputOTP
        pattern={REGEXP_ONLY_DIGITS}
        maxLength={MAX_LENGTH}
        name={name}
        onChange={handleChange}
        disabled={disabled}
        containerClassName="flex items-center justify-center gap-2 sm:gap-5"
      >
        {Array.from({ length: MAX_LENGTH }, (_, index) => (
          <InputOTPGroup key={index}>
            <InputOTPSlot
              index={index}
              className="border-Grey-100 bg-Grey-10 focus:border-Aqua-100 text-Grey-900 size-8 rounded-xl border text-base leading-6 font-medium focus:shadow-[0px_2px_4px_0px_#8F81F2] md:size-12 md:text-lg lg:size-12 disabled:cursor-not-allowed disabled:bg-Grey-400"
            />
          </InputOTPGroup>
        ))}
      </InputOTP>

      {errorMessage && <p className="text-red-500">{errorMessage.message}</p>}
    </div>
  );
}
