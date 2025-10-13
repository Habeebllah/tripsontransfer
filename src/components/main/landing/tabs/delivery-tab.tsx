"use client";

import useDelivery from "./hooks/use-delivery";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DeliveryTab() {
  const {
    register,
    onSubmit,
    formState,
    setValue,
    pickupDate,
    pickupTime,
    comment,
    deliveryType,
  } = useDelivery();
  const { errors, isSubmitting } = formState;

  const deliveryTypes = [
    "Document",
    "Box 10 kg",
    "Cargo delivery",
    "Food",
  ];

  const handleDeliveryTypeSelect = (selectedType: string) => {
    setValue("deliveryType", selectedType);
  };

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <InputField
          icon={"/svgs/location.svg"}
          showIcon={true}
          label="From"
          placeholder="New York Marriott Marquis, Broadway, New York, NY, USA"
          type="text"
          {...register("from")}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />
        <InputField
          icon={"/svgs/location.svg"}
          showIcon={true}
          label="To"
          placeholder="Union Square Cafe, East 19th Street, New York, NY, USA"
          type="text"
          {...register("to")}
          errorMessage={errors.to}
          inputClassName="!pr-0"
        />

        <DateTimePickerField
          name="pickup"
          label="Pick Up"
          date={pickupDate ? new Date(pickupDate) : undefined}
          onDateChange={(date) => setValue("pickup", date as Date)}
          time={pickupTime}
          onTimeChange={(time) => setValue("time", time)}
          errorMessage={errors.pickup || errors.time}
          required={false}
        />

        <InputField
          icon={"/svgs/info.svg"}
          showIcon={true}
          label="Comment"
          placeholder="Please specify weight, dimensions and contents of your deliv..."
          type="text"
          {...register("comment")}
          errorMessage={errors.comment}
          inputClassName="!pr-0"
        />

        <div className="flex flex-col gap-y-1.5">
          <label htmlFor="deliveryType" className="text-sm font-medium">
            Delivery Type
          </label>
          <div className="flex flex-wrap gap-2">
            {deliveryTypes.map((type) => (
              <Button
                key={type}
                type="button"
                variant={deliveryType === type ? "default" : "outline"}
                onClick={() => handleDeliveryTypeSelect(type)}
                className={cn(
                  "flex-grow",
                  deliveryType === type
                    ? "bg-Primary-800 text-white"
                    : "border-Grey-100 bg-Grey-10 text-Grey-900",
                )}
              >
                {type}
              </Button>
            ))}
          </div>
          {errors.deliveryType && (
            <p className="text-Red-100 text-xs md:text-sm">
              {errors.deliveryType.message}
            </p>
          )}
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Get Offer</SubmitButton>
      </form>
    </div>
  );
}
