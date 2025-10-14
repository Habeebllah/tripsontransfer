"use client";

import useAdditionalInfo from "./hooks/use-additional-info";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";

export default function AdditionalInfo() {
  const { register, onSubmit, formState, } =
    useAdditionalInfo();
  const { errors, isSubmitting } = formState;

  return (
    <div className="col-start w-full gap-5 rounded-xl bg-white p-4 border border-Grey-50 shadow-md">
      <h2 className="text-base text-Grey-800 font-semibold mb-4">Additional Information</h2>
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
        <SubmitButton isSubmitting={isSubmitting}>Get Offers</SubmitButton>
      </form>
    </div>
  );
}
