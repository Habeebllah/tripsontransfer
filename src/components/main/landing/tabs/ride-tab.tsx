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
  const adultNumber = watch("adult");
  const luggageNumber = watch("luggage");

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
          required={false}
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
            className="h-12 w-full border-dashed"
          >
            Add Return
          </Button>
        )}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-y-1.5">
            <label htmlFor="passenger" className="text-sm font-medium">
              Adult
            </label>
            <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5">
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  setValue("adult", Math.max(1, watch("adult") - 1))
                }
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
                disabled={adultNumber === 1}
              >
                <Minus />
              </Button>
              <InputField
                icon={""}
                type="number"
                label=""
                showLabel={false}
                className="flex-1"
                containerClassName="flex-center"
                min={1}
                inputClassName="!border-none text-center !p-0"
                {...register("adult", {
                  valueAsNumber: true,
                })}
              />
              <Button
                type="button"
                variant="ghost"
                onClick={() => setValue("adult", watch("adult") + 1)}
                className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
              >
                <Plus />
              </Button>
            </div>
          </div>
          <InputField
            icon={""}
            type="number"
            label="Children"
            placeholder="0"
            min={1}
            inputClassName="text-center"
            {...register("children", {
              valueAsNumber: true,
            })}
          />
          {errors.adult && errors.children && (
            <p className="text-Red-100 col-span-2 text-xs md:text-sm">
              Adult and children required
            </p>
          )}
        </div>

        <div className="flex flex-col gap-y-1.5">
          <label htmlFor="luggage" className="text-sm font-medium">
            Luggage
          </label>
          <div className="border-Grey-100 bg-Grey-10 flex items-center justify-between rounded-lg border px-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                setValue("luggage", Math.max(1, watch("luggage") - 1))
              }
              className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
              disabled={luggageNumber === 1}
            >
              <Minus />
            </Button>
            <InputField
              icon={""}
              type="number"
              label=""
              showLabel={false}
              className="flex-1"
              min={1}
              inputClassName="!border-none text-center"
              {...register("luggage", {
                valueAsNumber: true,
              })}
            />
            <Button
              type="button"
              variant="ghost"
              onClick={() => setValue("luggage", watch("luggage") + 1)}
              className="border-Grey-900 bg-Grey-900 flex-center size-6 rounded-full border p-0 text-white md:size-8"
            >
              <Plus />
            </Button>
          </div>
          {errors.luggage && (
            <p className="text-Red-100 text-xs md:text-sm">
              {errors.luggage.message}
            </p>
          )}
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Get Offer</SubmitButton>
      </form>
    </div>
  );
}
