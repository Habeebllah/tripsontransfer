import BaseButton from "@/components/ui/buttons/base-button";
import { CircleCheck } from "lucide-react";
import SubmitTipVerification from "./submit-tip-verification";
import {
  isDeliveryTripOffer,
  isHourlyTripOffer,
  isTripOffer,
} from "@/helpers/ride";

export default function SuccessTripStep({
  data,
  sessionId,
  tipAmount,
  handleClose,
}: {
  data: TripPageOffer;
  sessionId: string;
  tipAmount: string;
  handleClose: () => void;
}) {
  const { offers } = data;
  const offer = offers[0];
  const driverInfo = isTripOffer(offer)
    ? {
        fullname: offer.driver_fullname,
        email: offer.driver_email,
        phone: offer.driver_phone,
        languages: offer.driver_languages,
      }
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.driver_info
      : null;

  return (
    <div className="col-center relative w-full gap-6 px-2 py-8">
      {sessionId && (
        <SubmitTipVerification
          sessionId={sessionId}
          offerId={data.id.toString()}
          requestType={data.request_type}
          amount={Number(tipAmount)}
          currency={data.currency as CurrencyCode}
          driver={driverInfo ? driverInfo.fullname : "Driver"}
        />
      )}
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
      <BaseButton
        onClick={handleClose}
        className="bg-Secondary-900! min-h-10! py-3! text-white!"
      >
        Done
      </BaseButton>
    </div>
  );
}
