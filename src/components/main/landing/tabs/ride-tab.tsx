"use client";

import { useFieldArray } from "react-hook-form";
import useRide from "./hooks/use-ride";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

export default function RideTab() {
  const { register, onSubmit, formState, control, setValue, watch } = useRide();
  const { errors, isSubmitting } = formState;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "return",
  });

  const pickupDate = watch("pickup");
  const pickupTime = watch("time");

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <InputField
          icon={"/svgs/location.svg"}
          showIcon={true}
          label="From"
          placeholder="Address, airport, hotel"
          type="text"
          {...register("from")}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />
        <InputField
          icon={"/svgs/location.svg"}
          showIcon={true}
          label="To"
          placeholder="Address, airport, hotel"
          type="text"
          {...register("to")}
          errorMessage={errors.to}
          inputClassName="!pr-0"
        />

        <DateTimePickerField
          name="pickup"
          label="Pick Up"
          date={pickupDate}
          onDateChange={(date) => setValue("pickup", date as Date)}
          time={pickupTime}
          onTimeChange={(time) => setValue("time", time)}
          errorMessage={errors.pickup || errors.time}
          required
        />

        {fields.slice(0, 1).map((field, index) => (
          <div
            key={field.id}
            className="flex flex-col items-end justify-end gap-2"
          >
            <div className="w-full">
              <DateTimePickerField
                name={`return.${index}.date`}
                label={`Return`}
                date={watch(`return.${index}.date`)}
                onDateChange={(date) =>
                  setValue(`return.${index}.date`, date as Date)
                }
                time={watch(`return.${index}.time`)}
                onTimeChange={(time) => setValue(`return.${index}.time`, time)}
                errorMessage={
                  errors.return?.[index]?.date || errors.return?.[index]?.time
                }
                required
                className="flex-grow"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => remove(index)}
              className="h-12 w-12 p-0"
            >
              X
            </Button>
          </div>
        ))}

        {fields.length === 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => append({ date: undefined, time: "" })}
            className="h-12 w-full"
          >
            Add Return
          </Button>
        )}

        <div className="flex flex-col gap-y-1.5">
          <label htmlFor="passenger" className="text-sm font-medium">
            Passengers
          </label>
          <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border p-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                setValue("passenger", Math.max(1, watch("passenger") - 1))
              }
              className="border-Grey-800 flex-center size-8 rounded-full border p-0"
            >
              <Minus />
            </Button>
            <span className="text-lg font-medium">{watch("passenger")}</span>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setValue("passenger", watch("passenger") + 1)}
              className="border-Grey-800 flex-center size-8 rounded-full border p-0"
            >
              <Plus />
            </Button>
          </div>
          {errors.passenger && (
            <p className="text-Red-100 text-xs md:text-sm">
              {errors.passenger.message}
            </p>
          )}
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Get Offer</SubmitButton>
      </form>
    </div>
  );
}
