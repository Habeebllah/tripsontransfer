import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getSingleTripRequestsApi } from "@/services/apis/ride.api";
import { Metadata } from "next";
import Image from "next/image";
import SucessIcon from "/public/svgs/success.svg";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { StatusColorsMap } from "@/helpers/status";
import SubmitPaymentVerification from "@/components/main/users/offers/actions/submit-payment-verification";
import { requestTypeMap } from "@/mocks/constants";
import Stripe from "stripe";
import BaseButton from "@/components/ui/buttons/base-button";

export const metadata: Metadata = {
  title: "My Order",
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    session_id: string;
    token: string;
    request_type: OriginalRequestType;
  }>;
}) {
  const { id } = await params;
  const { session_id, request_type, token } = await searchParams;
  const paymentProvider = session_id ? "stripe" : token ? "paypal" : null;

  const rsp = await getSingleTripRequestsApi(id, request_type);
  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["payment_intent"],
  });
  const paymentData = session.payment_intent as Stripe.PaymentIntent;

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const data = rsp.body;

  return (
    <main>
      <SubmitPaymentVerification
        sessionId={session_id}
        amount={Number(data.offers[0].total_price)}
        requestType={requestTypeMap[data.request_type]}
        offerId={data.offers[0].id}
        requestId={Number(id)}
        provider={paymentProvider!}
        orderId={token}
        currency={data.currency}
      />
      <div className="container py-16 md:py-24">
        <div className="col-center gap-5 md:gap-8">
          <div className="bg-Aqua-0 flex-center size-28 md:size-36">
            <Image src={SucessIcon} alt="Success icon" />
          </div>
          <div className="col-center gap-2">
            <h1 className="text-center text-3xl font-semibold md:text-4xl">
              Payment Successful!
            </h1>
            <p className="text-center text-base font-normal text-[#4A5565]">
              A confirmation email has been sent to your email address
            </p>
          </div>
          <div className="border-Grey-50 w-full max-w-[720px] rounded-lg border">
            <div className="flex-between border-Grey-100 w-full border-b px-4 py-3">
              <span className="text-sm font-normal sm:text-base">
                Book id: <strong>{data.book_id}</strong>
              </span>
              <Badge
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                  StatusColorsMap["completed"],
                )}
              >
                Confirmed
              </Badge>
            </div>
            <div className="col-start w-full gap-6 px-4 py-6 md:px-6">
              <div className="col-start w-full gap-3">
                <h4 className="text-base font-bold md:text-lg">
                  Transport Details
                </h4>
                <ul className="col-start list-disc gap-2 px-5">
                  <li className="text-sm font-normal md:text-base">
                    <strong>Vehicle Type: </strong>{" "}
                    {data.vehicle_category_details.name} (
                    {data.vehicle_category_details.no_of_passengers} passengers,{" "}
                    {data.vehicle_category_details.no_of_bags} bags)
                  </li>
                </ul>
              </div>
              <div className="col-start w-full gap-3">
                <h4 className="text-base font-bold md:text-lg">Trip Details</h4>
                <ul className="col-start list-disc gap-2 px-5">
                  <li className="text-sm font-normal md:text-base">
                    <strong>Pickup Location: </strong> {data.pickup}
                  </li>
                  <li className="text-sm font-normal md:text-base">
                    <strong>Drop-off Location: </strong>
                    {data.dropoff}
                  </li>
                  <li className="text-sm font-normal md:text-base">
                    <strong>Adults: </strong>
                    {data.adults}
                  </li>
                  <li className="text-sm font-normal md:text-base">
                    <strong>Kids: </strong>
                    {data.kids}
                  </li>
                  <li className="text-sm font-normal md:text-base">
                    <strong>Luggage: </strong>
                    {data.luggage}
                  </li>
                </ul>
              </div>
              <div className="col-start bg-Grey-10 gap-3 rounded-xl px-4 py-5">
                <h3 className="text-base font-bold md:text-lg">
                  Cancellation Policy
                </h3>
                <p className="text-sm font-normal md:text-base">
                  This trip is non-refundable in case of cancellation. Let us
                  know if you’d like help contacting the driver, planning your
                  itinerary, or anything else for your trip.
                </p>
              </div>
              <div className="col-start border-Grey-100 w-full border-t px-4 py-3">
                <div className="flex-between w-full">
                  <span className="text-Grey-600 text-sm font-normal md:text-base">
                    Payment Method
                  </span>
                  <span className="text-sm font-medium capitalize md:text-base">
                    {session.payment_method_types[0]}
                  </span>
                </div>
                <div className="flex-between w-full">
                  <span className="text-Grey-600 text-sm font-normal md:text-base">
                    Transaction ID
                  </span>
                  <span className="max-w-[100px] truncate text-end text-sm font-medium md:max-w-fit md:text-base">
                    {paymentData.id ?? session_id}
                  </span>
                </div>
                <div className="flex-between w-full">
                  <span className="text-Grey-600 text-sm font-normal md:text-base">
                    Total Amount Paid
                  </span>
                  <span className="text-end text-sm font-medium md:text-base">
                    {data.currency} {data.offers[0].total_price}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <BaseButton href="/user/my-orders" className="max-w-[720px]">
            Done
          </BaseButton>
        </div>
      </div>
    </main>
  );
}
