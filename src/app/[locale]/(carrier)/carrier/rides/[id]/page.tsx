import DownIcon from "@/components/icons/down-icon";
import DistanceIcon from "@/components/main/icons/distance-icon";
import GuageIcon from "@/components/main/icons/guage-icon";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/ui/buttons/back-button";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { Calendar, TriangleAlert, User } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Chat from "/public/svgs/chat.svg";
import ConfirmedModal from "@/components/main/carriers/rides/modals/confirmed-modal";
import InProgressModal from "@/components/main/carriers/rides/modals/in-progress-modal";
import CompletedModal from "@/components/main/carriers/rides/modals/completed-modal";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { formatDate, formattedShortDate } from "@/helpers/date";
import {
  formatLabel,
  getFirstName,
  multiplyDistanceByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";
import {
  getSingleDriverCompletedOfferApi,
  getSingleDriverScheduledOfferApi,
} from "@/services/apis/carrier-ride.api";
import StartChat from "@/components/main/carriers/rides/actions/start-chat";
import { getCurrencySymbol } from "@/lib/currency";
import RenderCallDialog from "@/components/ui/widgets/render-call-dialog";

export const metadata: Metadata = {
  title: "Carrier - Ride Details",
};

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ offer_type: RequestType; status: RideStatus }>;
}) {
  const { id } = await params;
  const { offer_type, status } = await searchParams;

  const rsp =
    status === "completed"
      ? await getSingleDriverCompletedOfferApi(id, offer_type)
      : await getSingleDriverScheduledOfferApi(id, offer_type);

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
      <div className="col-start container gap-6 py-14">
        <div className="flex-between w-full">
          <div className="flex flex-wrap gap-2">
            <BackButton />
            <h1 className="text-Grey-700 text-lg font-medium sm:text-3xl">
              Ride Details
            </h1>
          </div>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const {
    offer_id,
    request_status,
    offer_price,
    comment,
    created_at,
    request_id,
    request_book_id,
    passenger_fullname,
    pickup,
    dropoff,
    pickup_address,
    dropoff_address,
    pickup_date,
    pickup_time,
    date,
    distance,
    distance_unit,
    estimated_time,
    currency,
    dropoff_date,
    dropoff_time,
    passenger_phone,
  } = rsp.body;

  return (
    <section className="col-start w-full bg-white pb-20 lg:pb-0">
      <nav className="border-Grey-50 flex-start w-full gap-5 border-b px-4 py-5 sm:py-8">
        <BackButton className="rounded-full" />
        <h1 className="text-lg font-semibold md:text-xl">Ride Details</h1>
      </nav>
      <div className="grid w-full grid-cols-1 items-start justify-start gap-5 px-5 pb-8 md:grid-cols-2">
        <div className="md:border-Grey-100 col-start size-full gap-5 pt-6 md:border-r md:pr-4">
          <div className="flex-between w-full gap-2">
            <h4 className="text-Grey-900 text-sm font-normal md:text-base">
              {request_book_id}
            </h4>
            <Badge
              className={cn(
                "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                StatusColorsMap[
                  request_status.toLowerCase() as keyof typeof StatusColorsMap
                ],
              )}
            >
              {formatLabel(request_status)}
            </Badge>
          </div>
          <span className="flex-start gap-2 text-sm font-semibold">
            <span>{formattedShortDate(pickup_date ?? created_at)}</span>
            <span className="bg-Grey-900 size-1 rounded-full" />
            <span>{pickup_time}</span>
          </span>
          {["upcoming", "confirmed"].includes(
            request_status.toLocaleLowerCase(),
          ) && <ConfirmedModal data={rsp.body} />}
          {request_status.toLocaleLowerCase() === "in_progress" && (
            <InProgressModal data={rsp.body} />
          )}
          {request_status.toLocaleLowerCase() === "completed" && (
            <CompletedModal id={id} />
          )}
          <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white p-3">
            <div className="flex-start gap-4">
              <div className="flex flex-col items-center">
                <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
                  A
                </div>
                {dropoff_time &&
                dropoff_time.length > 0 &&
                dropoff_date &&
                dropoff_date.length > 0 ? (
                  <div className="flex-start gap-3">
                    <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                      <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
                    </div>
                    <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                      <DownIcon className="text-Aqua-300 absolute -top-2 -left-[7px] rotate-180" />
                    </div>
                  </div>
                ) : (
                  <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                    <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
                  </div>
                )}
                <div className="flex-center bg-Primary-300 size-6 rounded-full text-xs font-bold text-white">
                  B
                </div>
              </div>
              <div className="col-start flex-1 gap-6">
                <div>
                  <p className="text-Grey-400 text-sm font-medium">Pickup</p>
                  <p className="text-sm font-normal md:text-base">
                    {(pickup ?? pickup_address) || "N/A"}
                  </p>
                </div>
                <div className="text-Aqua-300 flex items-center gap-4 text-sm font-semibold" />
                <div>
                  <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
                  <p className="text-sm font-normal md:text-base">
                    {(dropoff ?? dropoff_address) || "N/A"}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-start text-Grey-900 w-full gap-4 text-sm font-medium">
              <div className="flex-start gap-3">
                <Calendar className="text-Grey-400 size-5" />
                <p>{formatDate(pickup_date ?? date)}</p>
              </div>
              {dropoff_date && (
                <div className="flex-start gap-3">
                  <Calendar className="text-Grey-400 size-5" />
                  <p>Return {formatDate(dropoff_date ?? date)}</p>
                </div>
              )}
              <div className="flex-start gap-3">
                <GuageIcon />

                <p>
                  Estimated arrival{" "}
                  <span>
                    {dropoff_date && dropoff_date.length > 0
                      ? multiplyEstimatedTimeByTwo(estimated_time ?? "-")
                      : estimated_time}
                  </span>
                </p>
              </div>
              <div className="flex-start gap-3">
                <DistanceIcon />
                <p>
                  Distance{" "}
                  {dropoff_date && dropoff_date.length > 0
                    ? multiplyDistanceByTwo(distance, distance_unit)
                    : `${distance} ${distance_unit}`}
                </p>
              </div>
              <div className="flex-start gap-3">
                <Image className="size-5" src={Chat} alt="chat seat" />

                <p>{comment ?? "-"}</p>
              </div>
            </div>
            <div className="bg-Grey-10 border-Grey-50 mt-6 flex w-full flex-col items-start justify-start gap-2 rounded-lg border p-4 md:flex-row md:items-center md:justify-between">
              <div className="flex-start gap-1.5">
                <User className="text-Grey-400 size-4" />
                <span className="col-start">
                  <span className="text-Grey-400 text-xs font-medium">
                    Passenger Name
                  </span>
                  <span className="text-sm font-medium">
                    {getFirstName(passenger_fullname)}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RenderCallDialog phoneNumber={passenger_phone ?? ""} />
                <StartChat
                  offer_id={offer_id}
                  request_id={request_id}
                  request_type={offer_type}
                  type="carrier"
                />
              </div>
            </div>
            {/* <CancelTripAction id={String(id)} showDescription={false} /> */}
          </div>
        </div>
        <div className="col-start size-full gap-5 py-5">
          <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
            <div className="border-Grey-50 w-full border-b px-4 py-2">
              <h2 className="text-Grey-900 text-base font-semibold">Status</h2>
            </div>
            <div className="w-full px-4 pb-5">
              <div className="flex-start h-[200px] gap-5">
                <div className="flex h-full flex-col items-center justify-between">
                  <div
                    className={cn(
                      "bg-Primary-300 size-4 rounded-full md:size-6",
                      request_status.toLocaleLowerCase() === "cancelled" &&
                        "bg-Red-100",
                    )}
                  />
                  <div
                    className={cn(
                      "bg-Grey-100 w-0.5 grow",
                      ["in_progress", "completed"].includes(
                        request_status.toLocaleLowerCase(),
                      ) && "bg-Primary-300",
                      request_status.toLocaleLowerCase() === "cancelled" &&
                        "bg-Red-100",
                    )}
                  />
                  <div
                    className={cn(
                      "border-Grey-100 size-4 rounded-full border md:size-6",
                      ["in_progress", "completed"].includes(
                        request_status.toLocaleLowerCase(),
                      ) && "border-Primary-300 bg-Primary-300",
                      request_status.toLocaleLowerCase() === "cancelled" &&
                        "border-Red-100 bg-Red-100",
                    )}
                  />
                  <div
                    className={cn(
                      "bg-Grey-100 w-0.5 grow",
                      ["completed"].includes(request_status) &&
                        "bg-Primary-300",
                    )}
                  />
                  <div
                    className={cn(
                      "border-Grey-100 size-4 rounded-full border md:size-6",
                      request_status.toLocaleLowerCase() === "completed" &&
                        "border-Primary-300 bg-Primary-300",
                    )}
                  />
                </div>
                <div className="flex h-full flex-col items-start justify-between">
                  <div className="col-start text-Grey-90 gap-1">
                    <h4 className="text-sm md:text-base">Paid & Confirmed</h4>
                    <p className="text-Grey-400 text-xs md:text-sm">
                      {formatDate(created_at)}
                    </p>
                  </div>
                  <div className="col-start text-Grey-400 gap-1 font-medium">
                    <h4 className="text-sm md:text-base">In progress</h4>
                    <p className="text-xs md:text-sm">-</p>
                  </div>
                  <div className="col-start text-Grey-400 gap-1 font-medium">
                    <h4 className="text-sm md:text-base">Completed</h4>
                    <p className="text-xs md:text-sm">-</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
            <div className="border-Grey-50 flex-start w-full border-b px-4 py-2">
              <h2 className="text-Grey-900 text-base font-semibold">Earning</h2>
            </div>
            <div className="col-start w-full gap-2 px-2 pb-3">
              <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                <h6 className="font-medium">Ride cost</h6>
                <h3 className="font-semibold">
                  {getCurrencySymbol(currency as CurrencyCode)} {offer_price}
                </h3>
              </div>
              <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                <h6 className="font-medium">Booking fee</h6>
                <h3 className="text-Green-100 font-semibold">
                  {getCurrencySymbol(currency as CurrencyCode)} {0}
                </h3>
              </div>
              <div className="flex-between text-Grey-700 border-Grey-100 mt-2 w-full border-t py-2 text-sm md:text-base">
                <h6 className="font-medium">Total</h6>
                <h3 className="text-xl font-semibold">
                  {getCurrencySymbol(currency as CurrencyCode)} {offer_price}
                </h3>
              </div>
            </div>
          </div>
          <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
            <div className="border-Grey-50 flex-start w-full border-b px-4 py-2">
              <h2 className="text-Grey-900 text-base font-semibold">
                Contact Support
              </h2>
            </div>
            <div className="col-start w-full gap-4 px-4 pb-5">
              <p className="text-Grey-400 text-sm font-normal">
                Don&apos;t panic, you can contact support team to get help
              </p>
              <BaseButton
                href="/support"
                className="bg-Red-100! hover:bg-Red-100/60! flex-center h-10 gap-2"
              >
                <TriangleAlert /> Get help
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
