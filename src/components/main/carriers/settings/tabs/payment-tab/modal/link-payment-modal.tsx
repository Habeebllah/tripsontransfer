"use client";

import { useEffect } from "react";
import { SiPaypal, SiPayoneer } from "react-icons/si";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import InputField from "@/components/ui/form/input-field";
import SelectField from "@/components/ui/form/select-field";
import { Controller } from "react-hook-form";

import useCreatePayout from "./hooks/use-create-payout";
import { useApplication } from "@/context/application-context";
import { CURRENCY_LIST } from "@/mocks/constants";
import SubmitButton from "@/components/ui/buttons/submit-button";

interface LinkPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  earningsIds?: number[];
}

export function LinkPaymentModal({
  open,
  onOpenChange,
  earningsIds,
}: LinkPaymentModalProps) {
  const { currency } = useApplication();

  const { register, onSubmit, formState, setValue, watch, control } =
    useCreatePayout({
      onClose: () => onOpenChange(false),
    });

  const { errors, isSubmitting } = formState;
  const payoutMethod = watch("payout_method");

  useEffect(() => {
    if (currency?.code) {
      setValue("currency", currency.code);
    }
  }, [currency, setValue]);

  useEffect(() => {
    if (earningsIds?.length) {
      setValue("earnings_ids", earningsIds);
    }
  }, [earningsIds, setValue]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Preferred payout method</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <button
            type="button"
            onClick={() => setValue("payout_method", "Payoneer")}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border p-4 transition-all",
              payoutMethod === "Payoneer"
                ? "border-Primary-800 bg-Primary-0"
                : "border-Grey-100",
            )}
          >
            <div
              className={cn(
                "flex size-5 items-center justify-center rounded-full border-2",
                payoutMethod === "Payoneer"
                  ? "border-Primary-800"
                  : "border-Grey-300",
              )}
            >
              {payoutMethod === "Payoneer" && (
                <div className="bg-Primary-800 size-2.5 rounded-full" />
              )}
            </div>
            <SiPayoneer className="size-6" style={{ color: "#FF4800" }} />
            <span className="text-sm font-medium">Payoneer</span>
          </button>

          <button
            type="button"
            onClick={() => setValue("payout_method", "PayPal")}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border p-4 transition-all",
              payoutMethod === "PayPal"
                ? "border-Primary-800 bg-Primary-0"
                : "border-Grey-100",
            )}
          >
            <div
              className={cn(
                "flex size-5 items-center justify-center rounded-full border-2",
                payoutMethod === "PayPal"
                  ? "border-Primary-800"
                  : "border-Grey-300",
              )}
            >
              {payoutMethod === "PayPal" && (
                <div className="bg-Primary-800 size-2.5 rounded-full" />
              )}
            </div>
            <SiPaypal className="size-6" style={{ color: "#003087" }} />
            <span className="text-sm font-medium">PayPal</span>
          </button>

          {/* Account */}
          <InputField
            icon={"/svgs/chat.svg"}
            showIcon={false}
            label={
              payoutMethod === "PayPal" ? "PayPal Email" : "Payoneer Account ID"
            }
            placeholder={
              payoutMethod === "PayPal"
                ? "example@email.com"
                : "Your Payoneer ID"
            }
            disabled={!payoutMethod}
            errorMessage={errors.payout_account}
            {...register("payout_account")}
          />

          <Controller
            name="currency"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Currency"
                placeholder="Select currency"
                options={CURRENCY_LIST.map((c) => ({
                  name: `${c.code} — ${c.name}`,
                  value: c.code,
                }))}
                className={cn(
                  "mt-2 min-h-12 w-full rounded-lg border px-4",
                  errors.currency && "border-Red-100",
                )}
                {...field}
                handleValue={field.onChange}
              />
            )}
          />

          <SubmitButton
            isSubmitting={isSubmitting}
            disabled={isSubmitting || !payoutMethod}
            className="bg-Grey-900 hover:bg-Grey-800 w-full"
          >
            Link Account
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
