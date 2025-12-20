"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { handleError, handleSuccess } from "@/helpers/status";
import { rejectOfferRequestAction } from "@/lib/actions/ride.action";
import { cn } from "@/lib/utils";
import { PASSENGER_CANCELLATION_OPTIONS } from "@/mocks/constants";
import { Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type CancelActionProps = {
  title?: string;
  data: TripPageOffer;
  className?: string;
  showIcon?: boolean;
};

export default function CancelAction({
  title = "Cancel",
  data,
  className,
  showIcon = true,
}: CancelActionProps) {
  const { push } = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");

  const handleCancleOffer = async (comment: string) => {
    setSelectedReason(comment);
    setIsCancelling(true);
    try {
      const rsp = await rejectOfferRequestAction(String(data.id), {
        request_type: data.request_type,
        reason: comment,
      });
      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, push, "/user/my-orders");
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error during email sign up:", error);
      handleError("Something went wrong during email sign up.");
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger
        onClick={() => setShowModal(true)}
        className={cn(
          "bg-Red-0 border-Red-25 flex-center text-Red-100 gap-3 rounded-xl border px-3 py-1.5 text-xs font-medium sm:px-5 sm:text-sm",
          className,
        )}
      >
        {showIcon && <X />}
        {title}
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
        <nav className="col-start relative gap-5 px-5 pb-8">
          {PASSENGER_CANCELLATION_OPTIONS.map((reason, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleCancleOffer(reason.value)}
              className="text-Grey-900 hover:text-Red-100 text-start! text-base font-medium"
            >
              <h3 className="flex-between w-full">
                <span>{reason.name}</span>
                {isCancelling && reason.value === selectedReason && (
                  <div className="flex items-center justify-end py-3">
                    <Loader2 className="text-Secondary-900 size-4 animate-spin" />
                  </div>
                )}
              </h3>
              <p className="text-Grey-400 text-xs font-medium md:text-sm">
                {reason.desc}
              </p>
            </button>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}
