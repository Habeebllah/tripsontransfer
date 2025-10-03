"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import usePayment from "../hooks/use-payment";
import Image from "next/image";
import {
  formatCardNumber,
  formatCvv,
  formatExpirationDate,
} from "@/helpers/string";

export default function PaymentForm() {
  const { register, onSubmit, formState, watch } = usePayment();
  const { errors, isSubmitting } = formState;

  const cardNumber = watch("cardNumber");
  const expirationDate = watch("expirationDate");
  const cvv = watch("cvv");
  const cardHolderName = watch("cardHolderName");
  const city = watch("city");
  const country = watch("country");

  return (
    <form onSubmit={onSubmit} className="space-y-7 text-sm">
      {/* PayPal Section */}
      <div className="space-y-2">
        <h3 className="text-Grey-900 text-base font-medium">PayPal</h3>
        <InputField
          icon={"/svgs/paypal.svg"}
          showIcon={true}
          label="Email"
          showLabel={false}
          type="email"
          placeholder="johndoe@gmail.com"
          {...register("paypalEmail")}
          errorMessage={errors.paypalEmail}
          inputClassName="!pr-0"
        />
      </div>

      {/* Credit Cards Section */}
      <div className="space-y-2">
        <h3 className="text-Grey-900 text-base font-medium">Credit Cards</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Credit Card Input Fields */}
          <div className="space-y-3">
            <InputField
              icon={""}
              label="Card number"
              showLabel={false}
              type="text"
              placeholder="Card number"
              {...register("cardNumber")}
              errorMessage={errors.cardNumber}
              inputMode="numeric"
              inputClassName="!pr-0"
              maxLength={19}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                let formattedValue = "";
                for (let i = 0; i < value.length; i++) {
                  if (i > 0 && i % 4 === 0) {
                    formattedValue += "-";
                  }
                  formattedValue += value[i];
                }
                e.target.value = formattedValue;
                register("cardNumber").onChange(e);
              }}
            />
            <div className="grid grid-cols-2 gap-6">
              <InputField
                icon={""}
                label="Expiration date"
                showLabel={false}
                type="text"
                placeholder="Expiration date"
                {...register("expirationDate")}
                errorMessage={errors.expirationDate}
                inputMode="numeric"
                inputClassName="!pr-0"
                maxLength={5}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  let formattedValue = value;
                  if (value.length > 2) {
                    formattedValue = `${value.substring(0, 2)}/${value.substring(2, 4)}`;
                  }
                  e.target.value = formattedValue;
                  register("expirationDate").onChange(e);
                }}
              />
              <InputField
                icon={""}
                label="CVV"
                showLabel={false}
                type="text"
                placeholder="CVV"
                {...register("cvv")}
                errorMessage={errors.cvv}
                inputClassName="!pr-0"
                inputMode="numeric"
                maxLength={4}
              />
            </div>
            <InputField
              icon={""}
              label="Name"
              showLabel={false}
              type="text"
              placeholder="Name"
              {...register("cardHolderName")}
              errorMessage={errors.cardHolderName}
              inputClassName="!pr-0"
            />
            <InputField
              icon={""}
              label="Address"
              showLabel={false}
              type="text"
              placeholder="Address"
              {...register("address")}
              errorMessage={errors.address}
              inputClassName="!pr-0"
            />
            <div className="grid grid-cols-2 gap-6">
              <InputField
                icon={""}
                label="City"
                showLabel={false}
                type="text"
                placeholder="City"
                {...register("city")}
                errorMessage={errors.city}
                inputClassName="!pr-0"
              />
              <InputField
                icon={""}
                label="Country"
                showLabel={false}
                type="text"
                placeholder="Country"
                {...register("country")}
                errorMessage={errors.country}
                inputClassName="!pr-0"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <InputField
                icon={""}
                label="State"
                showLabel={false}
                type="text"
                placeholder="State"
                {...register("state")}
                errorMessage={errors.state}
                inputClassName="!pr-0"
              />
              <InputField
                icon={""}
                label="ZIP code"
                showLabel={false}
                type="text"
                placeholder="ZIP code"
                {...register("zipCode")}
                errorMessage={errors.zipCode}
                inputClassName="!pr-0"
                inputMode="numeric"
              />
            </div>
          </div>

          {/* Credit Card Preview */}
          <div className="bg-Grey-25 border-Grey-100 relative max-h-[240px] min-h-40 w-full rounded-lg border p-4 md:p-6">
            <p className="text-sm font-normal md:text-base">
              {cardHolderName || "Name"}
              <br />
              <span className="text-Grey-300">
                {city || "city"}, {country || "country"}
              </span>
            </p>
            <div className="mt-8 text-base font-semibold tracking-wider md:text-lg">
              {formatCardNumber(cardNumber)}
            </div>
            <div className="mt-4 flex justify-between text-sm">
              <div>
                <p className="text-Grey-300 text-base">Expiration date</p>
                <p className="text-base">
                  {formatExpirationDate(expirationDate)}
                </p>
              </div>
              <div>
                <p className="text-Grey-300 text-base">CVV</p>
                <p className="text-base">{formatCvv(cvv)}</p>
              </div>
              <Image
                src="/svgs/mastercard.svg" // Placeholder for card type icon
                alt="Card Type"
                width={40}
                height={25}
                className="h-auto w-10"
              />
            </div>
          </div>
        </div>
      </div>

      <SubmitButton isSubmitting={isSubmitting} className="!w-fit px-6 !py-3">
        Save
      </SubmitButton>
    </form>
  );
}
