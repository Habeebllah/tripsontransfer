import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { showToast } from "@/lib/toast";
import { PASSENGER_CANCELLATION_OPTIONS } from "@/mocks/constants";
import { X } from "lucide-react";

export default function CancelAction() {
  return (
    <Dialog>
      <DialogTrigger className="bg-Red-0 border-Red-25 flex-center text-Red-100 gap-3 rounded-xl border px-3 py-1.5 text-xs font-medium sm:px-5 sm:text-sm">
        <X />
        Cancel
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Cancellation reason
          </DialogTitle>
        </DialogHeader>
        <nav className="col-start gap-5 px-5 pb-8">
          {PASSENGER_CANCELLATION_OPTIONS.map((reason, idx) => (
            <DialogClose
              key={idx}
              onClick={() => showToast("Cancelled Successfully")}
              className="text-Grey-900 hover:text-Red-100 text-start! text-base font-medium"
            >
              <h3>{reason.name}</h3>
              <p className="text-Grey-400 text-xs font-medium md:text-sm">
                {reason.desc}
              </p>
            </DialogClose>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}
