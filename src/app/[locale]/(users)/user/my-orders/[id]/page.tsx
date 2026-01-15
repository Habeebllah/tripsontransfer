import DownIcon from "@/components/icons/down-icon";
import StartChat from "@/components/main/carriers/rides/actions/start-chat";
import GetUserName from "@/components/main/header/get-user-name";
import DistanceIcon from "@/components/main/icons/distance-icon";
import GuageIcon from "@/components/main/icons/guage-icon";
import CancelledModal from "@/components/main/users/my-orders/modals/cancelled-modal";
import InProgressModal from "@/components/main/users/my-orders/modals/in-progress-modal";
import PickUpModal from "@/components/main/users/my-orders/modals/pickup-modal";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/ui/buttons/back-button";
import BaseButton from "@/components/ui/buttons/base-button";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import RenderCallDialog from "@/components/ui/widgets/render-call-dialog";
import RenderDownloadReceipt from "@/components/ui/widgets/render-download-receipt";
import { formatDateWithoutTime } from "@/helpers/date";
import {
  isDeliveryTripRequestOffer,
  isHourlyTripRequestOffer,
  isTripRequestOffer,
} from "@/helpers/ride";
import { StatusColorsMap } from "@/helpers/status";
import { formatLabel, getFirstName } from "@/helpers/string";
import { getCurrencySymbol } from "@/lib/currency";
import { cn } from "@/lib/utils";
import {
  OFFER_FEATURE_MAP,
  requestTypeMap,
  VEHICLES_OFFERS,
} from "@/mocks/constants";
import { getSingleTripRequestsApi } from "@/services/apis/ride.api";
import {
  Calendar,
  IdCard,
  Luggage,
  PlaneLanding,
  TriangleAlert,
  Users,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Order Details",
};

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ request_type: OriginalRequestType }>;
}) {
  const { id } = await params;
  const { request_type } = await searchParams;
  const rsp = await getSingleTripRequestsApi(id, request_type);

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
              Trip detail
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
    book_id,
    pickup,
    dropoff,
    pickup_address,
    dropoff_address,
    pickup_date,
    pickup_time,
    date,
    time,
    status,
    adults,
    luggage,
    flight_number,
    name_to_hold,
    comment,
    distance,
    estimated_time,
    currency,
    distance_unit,
    offers,
    dropoff_date,
    dropoff_time,
  } = rsp.body;

  const offer = offers?.[0];

  const vehicleInfo =
    offer && isTripRequestOffer(offer)
      ? offer.vehicle_details
      : offer &&
          (isDeliveryTripRequestOffer(offer) || isHourlyTripRequestOffer(offer))
        ? offer.vehicle_info
        : null;

  const driverInfo =
    offer && isTripRequestOffer(offer)
      ? {
          fullname: offer.driver_fullname,
          email: offer.driver_email,
          phone: offer.driver_phone,
          languages: offer.driver_languages,
        }
      : offer &&
          (isDeliveryTripRequestOffer(offer) || isHourlyTripRequestOffer(offer))
        ? offer.driver_info
        : null;

  const primaryPicture =
    offer && isTripRequestOffer(offer)
      ? offer.vehicle_pictures.find((pic) => pic.is_primary)
      : offer &&
          (isDeliveryTripRequestOffer(offer) || isHourlyTripRequestOffer(offer))
        ? offer.vehicle_info.pictures.find((pic) => pic.is_primary)
        : null;

  const amenities =
    offer && isTripRequestOffer(offer)
      ? offer
      : offer &&
          (isDeliveryTripRequestOffer(offer) || isHourlyTripRequestOffer(offer))
        ? offer.vehicle_info.amenities?.details
        : {};

  return (
    <main className="px-6">
      <section className="bg-Grey-10 w-full">
        <div className="col-start gap-6 py-14">
          <div className="flex-between w-full">
            <div className="flex flex-wrap gap-2">
              <BackButton />
              <h1 className="text-Grey-700 text-lg font-medium sm:text-3xl">
                Order detail
              </h1>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <h4 className="text-Grey-900 text-sm font-normal md:text-base">
                {book_id}
              </h4>
              <Badge
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                  StatusColorsMap[
                    status.toLowerCase() as keyof typeof StatusColorsMap
                  ],
                )}
              >
                {formatLabel(status)}
              </Badge>
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
            <div className="col-start w-full gap-7">
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Trip Details
                  </h2>
                </div>
                <div className="w-full space-y-4 px-4 pb-5">
                  <div className="relative w-full">
                    <div className="flex-start gap-3">
                      <div className="col-start gap-2">
                        <div className="flex-center size-6 rounded-full bg-[#028b1e] text-xs font-bold text-white">
                          A
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="col-start gap-1">
                          <span className="text-Grey-400 text-sm">Pickup</span>
                          <p className="max-w-[280px] text-sm">
                            {(pickup ?? pickup_address) || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                    {dropoff_date && dropoff_date.length > 0 ? (
                      <div className="flex-start ml-2 gap-3">
                        <div className="bg-Aqua-300 relative h-20 w-0.5">
                          <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
                        </div>
                        <div className="bg-Aqua-300 relative h-20 w-0.5">
                          <DownIcon className="text-Aqua-300 absolute -top-2 -left-[7px] rotate-180" />
                        </div>
                      </div>
                    ) : (
                      <div className="bg-Aqua-300 relative ml-2 h-20 w-0.5">
                        <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
                      </div>
                    )}
                    {(dropoff ?? dropoff_address) && (
                      <div className="flex-start gap-3">
                        <div className="col-start gap-2">
                          <div className="flex-center size-6 rounded-full bg-[#bf2424] text-xs font-bold text-white">
                            B
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="col-start gap-1">
                            <span className="text-Grey-400 text-sm">
                              Drop-off
                            </span>
                            <p className="text-sm">
                              {(dropoff ?? dropoff_address) || "N/A"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <ul className="col-start text-Grey-900 gap-2 text-sm font-medium">
                    <li className="flex items-center gap-2">
                      <Calendar className="text-Grey-400 size-4" />
                      <span>
                        {formatDateWithoutTime(pickup_date ?? date)}{" "}
                        {pickup_time ?? time}
                      </span>
                    </li>
                    {dropoff_date && (
                      <li className="flex-start gap-3">
                        <Calendar className="text-Grey-400 size-5" />
                        <p>
                          <span className="text-Grey-400 text-xs font-normal">
                            Return
                          </span>{" "}
                          {formatDateWithoutTime(dropoff_date)} {dropoff_time}
                        </p>
                      </li>
                    )}
                    <li className="flex items-center gap-2">
                      <GuageIcon />
                      <span>Estimated arrival {estimated_time}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <DistanceIcon />
                      <span>Distance {`${distance} ${distance_unit}`}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="text-Grey-400 size-4" />
                      <span>Adults {adults}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Luggage className="text-Grey-400 size-4" />
                      <span>{luggage}</span>
                    </li>
                    {flight_number && flight_number.length > 0 && (
                      <li className="flex items-center gap-2">
                        <PlaneLanding className="text-Grey-400 size-4" />
                        <span>{flight_number}</span>
                      </li>
                    )}
                    {name_to_hold && name_to_hold.length > 0 && (
                      <li className="flex items-center gap-2">
                        <IdCard className="text-Grey-400 size-4" />
                        <span>{name_to_hold ?? "-"}</span>
                      </li>
                    )}
                    {comment && comment.length > 0 && (
                      <li className="flex items-center gap-2">
                        <Image
                          src={"/svgs/chat.svg"}
                          alt="chat icon"
                          width={18}
                          height={18}
                          className="size-4"
                        />
                        <span>{comment ?? "-"}</span>
                      </li>
                    )}
                  </ul>
                  {/* {status.toLocaleLowerCase() !== "cancelled" && (
                    <CancelAction
                      title="Cancel this trip"
                      className="border-Grey-100 flex-center text-Red-100 w-full gap-3 rounded-xl border bg-white px-3 py-3 text-xs font-medium sm:px-5 sm:text-sm"
                      data={rsp.body}
                      showIcon={false}
                    />
                  )} */}
                </div>
              </div>
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Status
                  </h2>
                </div>
                <div className="w-full px-4 pb-5">
                  <div className="flex-start h-[200px] gap-5">
                    <div className="flex h-full flex-col items-center justify-between">
                      <div
                        className={cn(
                          "bg-Primary-300 size-4 rounded-full md:size-6",
                          status.toLocaleLowerCase() === "cancelled" &&
                            "bg-Red-100",
                        )}
                      />
                      <div
                        className={cn(
                          "bg-Grey-100 w-0.5 grow",
                          ["in_progress", "completed"].includes(
                            status.toLocaleLowerCase(),
                          ) && "bg-Primary-300",
                          status.toLocaleLowerCase() === "cancelled" &&
                            "bg-Red-100",
                        )}
                      />
                      <div
                        className={cn(
                          "border-Grey-100 size-4 rounded-full border md:size-6",
                          ["in_progress", "completed"].includes(
                            status.toLocaleLowerCase(),
                          ) && "border-Primary-300 bg-Primary-300",
                          status.toLocaleLowerCase() === "cancelled" &&
                            "border-Red-100 bg-Red-100",
                        )}
                      />
                      <div
                        className={cn(
                          "bg-Grey-100 w-0.5 grow",
                          ["completed"].includes(status) && "bg-Primary-300",
                        )}
                      />
                      <div
                        className={cn(
                          "border-Grey-100 size-4 rounded-full border md:size-6",
                          status.toLocaleLowerCase() === "completed" &&
                            "border-Primary-300 bg-Primary-300",
                        )}
                      />
                    </div>
                    <div className="flex h-full flex-col items-start justify-between">
                      <div className="col-start text-Grey-90 gap-1">
                        <h4 className="text-sm md:text-base">
                          Paid & Confirmed
                        </h4>
                        <p className="text-Grey-400 text-xs md:text-sm">
                          {formatDateWithoutTime(pickup_date ?? date)}{" "}
                          {pickup_time ?? time}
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
            </div>
            {/* DRIVER INFO */}
            <div className="col-start w-full gap-5">
              {status.toLocaleLowerCase() === "cancelled" && <CancelledModal />}
              {status.toLocaleLowerCase() === "in_progress" && (
                <PickUpModal data={rsp.body} />
              )}
              {status.toLocaleLowerCase() === "completed" && (
                <InProgressModal data={rsp.body} />
              )}
              {status.toLocaleLowerCase() !== "cancelled" && (
                <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                  <div className="border-Grey-50 w-full border-b px-4 py-2">
                    <h2 className="text-Grey-900 text-base font-semibold">
                      Driver Details
                    </h2>
                  </div>
                  <div className="w-full px-5 pb-8">
                    <div className="bg-Grey-10 border-Grey-50 flex w-full items-center justify-between rounded-lg border p-4">
                      <div className="flex flex-col items-start gap-1.5 sm:flex-row">
                        <GetUserName
                          fullName={driverInfo?.fullname ?? "Passenger"}
                          className="bg-Aqua-300! size-10 text-white"
                        />
                        <span className="col-start">
                          <span className="text-Grey-400 text-xs font-medium">
                            Driver&apos;s Name
                          </span>
                          <span className="text-sm font-medium">
                            {driverInfo?.fullname
                              ? getFirstName(driverInfo.fullname)
                              : driverInfo && getFirstName(driverInfo.email)}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4">
                        <RenderCallDialog
                          phoneNumber={driverInfo?.phone ?? ""}
                        />
                        {offer && (
                          <StartChat
                            offer_id={offer.id}
                            request_id={Number(id)}
                            request_type={requestTypeMap[request_type]}
                            type="passenger"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {status.toLocaleLowerCase() !== "cancelled" && (
                <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                  <div className="border-Grey-50 w-full border-b px-4 py-2">
                    <h2 className="text-Grey-900 text-base font-semibold">
                      Vehicle Details
                    </h2>
                  </div>
                  <div className="grid w-full grid-cols-1 gap-4 px-4 pb-5 md:grid-cols-[327px_1fr]">
                    <div className="col-start w-full gap-4">
                      <div className="bg-Grey-25 flex-center relative min-h-[200px] w-full rounded-lg">
                        <Image
                          src={primaryPicture?.url ?? "/svgs/no-ride.svg"}
                          alt="car image"
                          fill
                        />
                      </div>
                      <h3 className="text-Grey-500 flex-start gap-5 text-base font-medium md:text-lg">
                        <span>License Plate</span>{" "}
                        <span className="text-Grey-900 text-lg font-bold md:text-xl">
                          {vehicleInfo?.plate_number ?? "-"}
                        </span>
                      </h3>
                    </div>

                    <div className="col-start w-full gap-2">
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Brand
                        </p>
                        <p className="text-Grey-900 text-base font-bold md:text-lg">
                          {vehicleInfo?.brand ?? "-"}
                        </p>
                      </div>
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Model
                        </p>
                        <p className="text-Grey-900 text-base font-bold md:text-lg">
                          {vehicleInfo?.model ?? "-"}
                        </p>
                      </div>
                      {/* <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Class
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        {vehicle_category_name}
                      </p>
                    </div> */}
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Passengers
                        </p>
                        <p className="text-Grey-900 text-base font-bold md:text-lg">
                          {vehicleInfo?.no_of_passengers ?? "-"}
                        </p>
                      </div>
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Luggage
                        </p>
                        <p className="text-Grey-900 text-base font-bold md:text-lg">
                          {vehicleInfo?.no_of_luggage ?? "-"}
                        </p>
                      </div>
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Year
                        </p>
                        <p className="text-Grey-900 text-base font-bold md:text-lg">
                          {vehicleInfo?.year ?? "-"}
                        </p>
                      </div>
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Color
                        </p>
                        <p className="text-Grey-900 text-base font-bold capitalize md:text-lg">
                          {vehicleInfo?.color ?? "-"}
                        </p>
                      </div>
                      <div className="grid w-full grid-cols-2">
                        <p className="text-Grey-500 text-base font-medium md:text-lg">
                          Amenities
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {VEHICLES_OFFERS.filter((feature) => {
                            const backendField =
                              OFFER_FEATURE_MAP[feature.value];
                            return amenities?.[backendField] === true;
                          }).map((feature, idx) => (
                            <Image
                              key={idx}
                              src={feature.icon}
                              alt={feature.name}
                              width={20}
                              height={20}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div
                className={cn(
                  "grid w-full grid-cols-1 gap-5",
                  status.toLocaleLowerCase() === "cancelled"
                    ? ""
                    : "md:grid-cols-2",
                )}
              >
                <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                  <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
                    <h2 className="text-Grey-900 text-base font-semibold">
                      Billing
                    </h2>
                    {["confirmed", "in_progress", "completed"].includes(
                      status.toLocaleLowerCase(),
                    ) && (
                      <span className="text-Green-400 text-sm font-semibold md:text-base">
                        Paid
                      </span>
                    )}
                  </div>
                  <div className="col-start w-full gap-4 px-4 pb-5">
                    <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                      <h5>Price</h5>
                      <h4 className="font-semibold">
                        {getCurrencySymbol(currency as CurrencyCode)}{" "}
                        {(offer && offer.total_price) ?? 0.0}
                      </h4>
                    </div>
                    <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                      <h5>Discount</h5>
                      <h4 className="text-Green-400 font-semibold">
                        {getCurrencySymbol(currency as CurrencyCode)} 0
                      </h4>
                    </div>
                    <div className="flex-between text-Grey-700 border-Grey-100 mt-3 w-full border-t pt-4 text-sm md:text-base">
                      <h5>Total</h5>
                      <h4 className="text-lg font-semibold md:text-xl">
                        {getCurrencySymbol(currency as CurrencyCode)}{" "}
                        {(offer && offer.total_price) ?? 0.0}
                      </h4>
                    </div>
                    <RenderDownloadReceipt
                      tripId={id}
                      request_type={request_type}
                    />
                  </div>
                </div>
                {["confirmed", "in_progress", "completed"].includes(
                  status.toLocaleLowerCase(),
                ) && (
                  <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                    <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
                      <h2 className="text-Grey-900 text-base font-semibold">
                        Contact Support
                      </h2>
                      <span className="text-Green-400 text-sm font-semibold md:text-base">
                        Paid
                      </span>
                    </div>
                    <div className="col-start w-full gap-4 px-4 pb-5">
                      <p className="text-Grey-400 text-sm font-normal md:text-base">
                        Don&apos;t panic, you can contact the available contacts
                        to get help
                      </p>
                      <BaseButton
                        href="/support"
                        className="bg-Red-100! hover:bg-Red-100/60! flex-center gap-2"
                      >
                        <TriangleAlert /> Get help
                      </BaseButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
