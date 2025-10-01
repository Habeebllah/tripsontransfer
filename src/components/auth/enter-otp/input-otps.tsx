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
};

export default function InputOTPs({
  name,
  register,
  errorMessage,
}: InputOTPsProps) {
  const handleChange = (value: string) => {
    register?.onChange({ target: { name: register?.name || name, value } });
  };

  return (
    <div className="space-y-1.5">
      <input type="hidden" name={register?.name || name} {...register} />

      <InputOTP
        pattern={REGEXP_ONLY_DIGITS}
        maxLength={MAX_LENGTH}
        name={name}
        onChange={handleChange}
        containerClassName="flex items-center justify-center gap-2 sm:gap-5"
      >
        {Array.from({ length: MAX_LENGTH }, (_, index) => (
          <InputOTPGroup key={index}>
            <InputOTPSlot
              index={index}
              className="border-Grey-100 bg-Grey-10 focus:border-Aqua-100 size-8 md:size-12 rounded-xl border text-base md:text-lg leading-6 font-medium text-Grey-900 focus:shadow-[0px_2px_4px_0px_#8F81F2] lg:size-12"
            />
          </InputOTPGroup>
        ))}
      </InputOTP>

      {errorMessage && <p className="text-red-500">{errorMessage.message}</p>}
    </div>
  );
}
