"use client";

import useDelivery from "./hooks/use-delivery";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField, {
  timeOptions,
} from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";


export default function DeliveryTab() {
  const {
    register,
    onSubmit,
    formState,
    setValue,
    pickupDate,
    pickupTime,
    comment,
    watch
  } = useDelivery();
  const { errors, isSubmitting } = formState;

  const deliveryTypes = ["Document", "Box 10 kg", "Cargo delivery", "Food"];

  const handleDeliveryTypeSelect = (selectedType: string) => {
    const currentComment = comment || "";
    const newComment = currentComment
      ? `${currentComment}, ${selectedType}`
      : selectedType;
    setValue("comment", newComment);
  };

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4">
      <form onSubmit={onSubmit} className="w-full space-y-3">

        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label="From"
          placeholder="New York Marriott Marquis, Broadway, New York, NY, USA"
          name="from"
          register={register("from")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label="To"
          placeholder="Union Square Cafe, East 19th Street, New York, NY, USA"
          name="to"
          register={register("to")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.to}
          inputClassName="!pr-0"
        />

        <div className="relative w-full">
          <DateTimePickerField
            name="pickup"
            label="Pick Up"
            showRenderLabel={true}
            renderLabel={
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "bg-Secondary-900 hover:bg-Secondary-800 px-3 py-1! text-xs text-white hover:text-white md:mr-3",
                )}
                onClick={() => {
                  const now = new Date();
                  const currentHour = now.getHours();
                  const currentMinute = now.getMinutes();

                  // Find the closest time option
                  let closestTime = timeOptions[0];
                  let minDiff = Infinity;

                  for (const option of timeOptions) {
                    const [hourStr, minuteStr] = option.split(":");
                    const optionHour = parseInt(hourStr);
                    const optionMinute = parseInt(minuteStr);

                    const diffHour = optionHour - currentHour;
                    const diffMinute = optionMinute - currentMinute;

                    // Calculate total minutes difference
                    const totalDiff = diffHour * 60 + diffMinute;

                    // We want the closest time, so we take the absolute difference
                    const absTotalDiff = Math.abs(totalDiff);

                    if (absTotalDiff < minDiff) {
                      minDiff = absTotalDiff;
                      closestTime = option;
                    }
                  }

                  setValue("pickup", now);
                  setValue("time", closestTime);
                }}
              >
                Instant Ride
              </Button>
            }
            date={pickupDate ? new Date(pickupDate) : undefined}
            onDateChange={(date) => setValue("pickup", date as Date)}
            time={pickupTime}
            onTimeChange={(time) => setValue("time", time)}
            errorMessage={errors.pickup || errors.time}
            required={false}
          />
        </div>

        <InputField
          icon={"/svgs/chat.svg"}
          showIcon={true}
          label="Comment"
          placeholder="Please specify weight, dimensions and contents of your deliv..."
          type="text"
          {...register("comment")}
          errorMessage={errors.comment}
          inputClassName="!pr-0"
        />

        <div className="flex flex-wrap gap-5">
          {deliveryTypes.map((type) => (
            <Button
              key={type}
              type="button"
              variant="outline"
              onClick={() => handleDeliveryTypeSelect(type)}
              className={cn(
                "bg-Grey-10 text-Grey-900 rounded-full",
                comment === type ? "border-Primary-800" : "border-Grey-100",
              )}
            >
              {type}
            </Button>
          ))}
        </div>

        <SubmitButton isSubmitting={isSubmitting}>Get Offer</SubmitButton>
      </form>
    </div>
  );
}
