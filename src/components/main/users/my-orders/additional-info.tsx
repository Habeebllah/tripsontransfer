"use client";

import useAdditionalInfo from "./hooks/use-additional-info";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import VehicleCategorySelector from "./vehicle-category-selector";

export default function AdditionalInfo({
  currentTab,
  vehicleCategories,
}: {
  currentTab: RideTab;
  vehicleCategories: VehicleCategory[];
}) {
  const { register, onSubmit, formState, vehicleCategoryId, vehicleCategory } =
    useAdditionalInfo({ currentTab });
  const { errors, isSubmitting } = formState;

  return (
    <div className="col-start border-Grey-50 w-full gap-5 rounded-xl border bg-white p-4 shadow-md">
      {["ride", "hour"].includes(currentTab) && (
        <VehicleCategorySelector vehicleCategories={vehicleCategories} />
      )}
      <h2 className="text-Grey-800 mb-4 text-base font-semibold">
        Additional Information
      </h2>
      <form onSubmit={onSubmit} className="w-full space-y-3">
        <InputField
          icon={"/svgs/plane.svg"}
          showIcon={true}
          label="Flight Number"
          placeholder="Arrival flight number"
          type="text"
          {...register("flightNumber")}
          errorMessage={errors.flightNumber}
          inputClassName="!pr-0"
        />
        <InputField
          icon={"/svgs/id-card.svg"}
          showIcon={true}
          label="Name on a sign the driver will hold"
          placeholder="eg. john doe"
          type="text"
          {...register("nameOnSign")}
          errorMessage={errors.nameOnSign}
          inputClassName="!pr-0"
        />
        <InputField
          icon={"/svgs/chat.svg"}
          showIcon={true}
          label="Comment"
          placeholder="Luggage information, special needs or tasks for the driver"
          type="text"
          {...register("additionalComment")}
          errorMessage={errors.additionalComment}
          inputClassName="!pr-0"
        />
        <SubmitButton
          disabled={
            ["ride", "hour"].includes(currentTab)
              ? !vehicleCategoryId ||
                (vehicleCategory && vehicleCategory.id === -1)
              : false
          }
          isSubmitting={isSubmitting}
        >
          Get Offers
        </SubmitButton>
      </form>
    </div>
  );
}
