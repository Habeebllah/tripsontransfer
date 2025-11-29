import BaseButton from "@/components/ui/buttons/base-button";
import { Clock4 } from "lucide-react";

export default function CancelledModal() {
  return (
    <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4 md:flex-row md:items-center md:justify-between">
      <div className="col-start max-w-[614px] gap-2">
        <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
          Refund
        </h2>
        <p className="text-Grey-400 text-sm font-normal md:text-base">
          Your refund process will be processed within 1-3 working days
        </p>
      </div>
      <BaseButton className="flex-center text-Aqua-200! bg-Aqua-0! gap-2 px-6 py-3! md:w-fit!">
        <Clock4 className="size-5" /> Processing
      </BaseButton>
    </div>
  );
}
