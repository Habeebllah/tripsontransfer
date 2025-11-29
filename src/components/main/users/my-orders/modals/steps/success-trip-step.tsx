import BaseButton from "@/components/ui/buttons/base-button";
import { DialogClose } from "@/components/ui/dialog";
import { CircleCheck } from "lucide-react";

export default function SuccessTripStep() {
  return (
    <div className="col-center w-full gap-6 px-2 py-8">
      <div className="bg-Aqua-0 flex-center size-36 rounded-full">
        <CircleCheck className="text-Aqua-300 size-28" />
      </div>
      <h2 className="text-Grey-900 text-center text-2xl font-semibold md:text-3xl">
        Tip Payment <br />
        Successful!
      </h2>
      <p className="text-Grey-[#4A5565] text-center text-base font-normal">
        Trip completed successfully. We appreciate you choosing GetTranzport —
        safe travels on your next ride.
      </p>
      <DialogClose asChild>
        <BaseButton className="bg-Secondary-900! min-h-10! py-3! text-white!">
          Done
        </BaseButton>
      </DialogClose>
    </div>
  );
}
