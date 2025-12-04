"use client";

import useDelivery from "./hooks/use-delivery";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import DateTimePickerField from "@/components/ui/form/date-time-picker-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AutocompleteInputField from "@/components/ui/form/autocomplete-input-field";
import { useTranslation } from "react-i18next";

export default function DeliveryTab() {
  const { t } = useTranslation();
  const {
    register,
    onSubmit,
    formState,
    setValue,
    pickupDate,
    pickupTime,
    comment,
    watch,
    setIsInstant,
  } = useDelivery();
  const { errors, isSubmitting } = formState;

  const deliveryTypes = [
    t("package_type_1"),
    t("package_type_2"),
    t("package_type_3"),
    t("package_type_4"),
  ];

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
          label={t("ride_from_text")}
          placeholder={t("ride_from_placeholder")}
          name="from"
          register={register("from")}
          setValue={setValue}
          watch={watch}
          errorMessage={errors.from}
          inputClassName="!pr-0"
        />
        <AutocompleteInputField
          icon={"/svgs/location.svg"}
          label={t("ride_to_text")}
          placeholder={t("ride_from_placeholder")}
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
            label={t("ride_pick_up")}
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

                  let displayHour = currentHour;
                  let ampm = "AM";
                  if (currentHour >= 12) {
                    ampm = "PM";
                    if (currentHour > 12) {
                      displayHour -= 12;
                    }
                  } else if (currentHour === 0) {
                    displayHour = 12;
                  }

                  const formattedMinute = Math.round(currentMinute / 5) * 5;
                  const formattedTime = `${displayHour.toString().padStart(2, "0")}:${formattedMinute.toString().padStart(2, "0")} ${ampm}`;

                  setIsInstant(true);
                  setValue("pickup", now);
                  setValue("time", formattedTime);
                }}
              >
                {t("ride_instant_text")}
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
          label={t("tab_comment_text")}
          placeholder={t("tab_comment_placeholder")}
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
