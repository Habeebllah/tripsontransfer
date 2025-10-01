"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import useBusiness from "./hooks/use-business";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

export default function BusinessForm() {
  const { register, onSubmit, formState, setValue, watch } = useBusiness();
  const { errors, isSubmitting } = formState;

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white text-Grey-900 p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <InputField
          icon={""}
          showIcon={false}
          label="Company Name"
          placeholder="Enter business name"
          type="text"
          {...register("businessName")}
          errorMessage={errors.businessName}
          inputClassName="!pr-0"
        />

        <div className="flex flex-col gap-y-1.5">
          <label htmlFor="quantity" className="text-sm font-medium">
            How many bookings do you expect to make each month?
          </label>
          <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border p-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                setValue("quantity", Math.max(1, watch("quantity") - 1))
              }
              className="border-Grey-800 flex-center size-8 rounded-full border p-0"
            >
              <Minus />
            </Button>
            <span className="text-lg font-medium">{watch("quantity")}</span>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setValue("quantity", watch("quantity") + 1)}
              className="border-Grey-800 flex-center size-8 rounded-full border p-0"
            >
              <Plus />
            </Button>
          </div>
          {errors.quantity && (
            <p className="text-Red-100 text-xs md:text-sm">
              {errors.quantity.message}
            </p>
          )}
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Join Now</SubmitButton>
      </form>
    </div>
  );
}
