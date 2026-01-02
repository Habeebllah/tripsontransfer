import DownIcon from "@/components/icons/down-icon";
import MakeOfferForm from "@/components/main/carriers/request/make-offer/make-offer-form";
import { RequestMapDisplay } from "@/components/main/carriers/request/request-map-display";
import BackButton from "@/components/ui/buttons/back-button";
import { formattedShortDate, formatTime } from "@/helpers/date";
import {
  formatLabel,
  multiplyDistanceByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";
import { Clock4, Luggage, Map } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier - Offer",
};

type PageParams = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    pickup: string;
    dropoff: string;
    dropoff_time?: string;
    dropoff_date?: string;
    distance: string;
    distance_unit: string;
    estimated_time: string;
    adults: string;
    kids: string;
    luggage: string;
    vehicle_category_name: string;
    created_at: string;
    pickup_date: string;
    pickup_time: string;
    book_id: string;
    recommended_price: string;
    request_type: string;
    package_type: string;
    comment: string;
  }>;
};

export default async function page({ params, searchParams }: PageParams) {
  const { id } = await params;
  const {
    pickup,
    dropoff,
    dropoff_time,
    dropoff_date,
    distance,
    distance_unit,
    estimated_time,
    adults,
    kids,
    luggage,
    vehicle_category_name,
    created_at,
    pickup_date,
    pickup_time,
    book_id,
    recommended_price,
    request_type,
    package_type,
    comment,
  } = await searchParams;

  return (
    <section className="col-start w-full bg-white pb-20 lg:pb-0">
      <nav className="border-Grey-50 flex-start w-full gap-5 border-b px-4 py-8">
        <BackButton className="rounded-full" />
        <h2 className="text-lg font-semibold md:text-xl">
          {book_id}{" "}
          <span className="text-Grey-400 block text-sm">
            {" "}
            {formatTime(created_at)}
          </span>
        </h2>
      </nav>
      <div className="grid w-full grid-cols-1 items-start justify-start gap-5 px-5 pb-8 md:grid-cols-2">
        <div className="md:border-Grey-100 col-start size-full gap-5 pt-6 pr-4 md:border-r">
          <div className="col-start gap-2">
            <span className="text-sm font-semibold">
              {formattedShortDate(pickup_date)} &bull; {pickup_time}
            </span>
            {dropoff_date && dropoff_time && (
              <span className="text-sm font-semibold">
                <span className="text-Grey-400 text-xs font-normal">
                  Return
                </span>{" "}
                {formattedShortDate(dropoff_date)} &bull; {dropoff_time}
              </span>
            )}
          </div>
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
                <p className="text-sm font-normal md:text-base">{pickup}</p>
              </div>
              <div className="text-Aqua-300 flex items-center gap-4 text-sm font-semibold">
                <span className="flex-start gap-1">
                  <Map className="size-4" />{" "}
                  {dropoff_date && dropoff_date.length > 0
                    ? multiplyDistanceByTwo(distance, distance_unit)
                    : `${distance} ${distance_unit}`}
                </span>
                <span className="flex-start gap-1">
                  <Clock4 className="size-4" />{" "}
                  {dropoff_date && dropoff_date.length > 0
                    ? multiplyEstimatedTimeByTwo(estimated_time ?? "-")
                    : estimated_time}
                </span>
              </div>
              <div>
                <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
                <p className="text-sm font-normal md:text-base">{dropoff}</p>
              </div>
            </div>
          </div>
          {["ride_offer", "hourly_ride"].includes(request_type) && (
            <div className="col-start gap-2">
              <h4 className="text-Grey-900 text-sm font-medium">Passenger</h4>
              <div className="flex flex-wrap gap-3">
                <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
                  Adults x {adults}
                </span>
                <span className="bg-Aqua-0 border-Aqua-25 flex-center gap-1 rounded-full border px-4 py-2 text-xs font-semibold">
                  <svg
                    width="15"
                    height="16"
                    viewBox="0 0 15 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.0904 7.80362L10.2094 7.3718C9.73837 7.3012 9.2742 7.5361 9.0521 7.95745L8.75 8.53057C9.36078 8.37737 9.92961 8.27772 10.4335 8.27772C11.6003 8.27772 12.3848 8.82705 12.5627 9.99051L12.7581 10.0198C13.3703 10.1116 13.9406 9.68976 14.0323 9.0778C14.1241 8.46583 13.7023 7.89538 13.0904 7.80362Z"
                      fill="#0D0D12"
                    />
                    <path
                      d="M4.49491 5.32126C4.31778 5.41541 4.16316 5.53514 4.03223 5.67298C4.38353 6.43637 4.67481 7.45956 4.90929 8.27136C5.00864 8.61535 5.24749 8.90961 5.5646 9.07876C5.75764 9.18172 5.97527 9.23616 6.19397 9.23616C6.33201 9.23616 6.46867 9.21487 6.60016 9.17284C7.1967 8.98222 7.76767 8.79837 8.31081 8.64649L7.27857 6.70449L9.64663 4.94346C10.1432 4.5742 10.2464 3.87229 9.87709 3.37572C9.50786 2.87916 8.80588 2.776 8.30935 3.14527L5.63568 5.13356C5.25841 5.07159 4.85859 5.12794 4.49491 5.32126Z"
                      fill="#0D0D12"
                    />
                    <path
                      d="M10.4335 9.10699C9.5039 9.10699 8.18957 9.53663 6.85263 9.9637C6.63757 10.0324 6.41533 10.0664 6.19382 10.0664C5.84137 10.0664 5.49073 9.98038 5.17379 9.8113C4.65764 9.536 4.27388 9.06375 4.11156 8.50175C3.57331 6.63819 3.00848 4.68485 2.01168 4.93362C0.379819 5.34089 -0.421268 7.76173 0.22239 10.3408C0.562112 11.702 1.23642 12.835 2.03741 13.5418C2.12181 13.6309 2.2136 13.7154 2.31156 13.7958C2.28035 14.0227 2.08571 15.4383 2.05419 15.6673C2.03002 15.8431 2.16678 15.9996 2.34391 15.9996H8.55558C8.73294 15.9996 8.86943 15.8428 8.84529 15.6673C8.82147 15.4942 8.65423 14.2779 8.63204 14.1165C10.769 13.1953 12.0907 11.4688 11.6998 9.90253C11.5548 9.32143 11.0901 9.10699 10.4335 9.10699Z"
                      fill="#0D0D12"
                    />
                    <path
                      d="M3.12317 4.41195C4.91114 4.69788 6.29738 2.80648 5.4319 1.17826C4.85659 0.0958122 3.51265 -0.315238 2.4302 0.260107C1.34775 0.835453 0.936703 2.17939 1.51208 3.26184C1.84626 3.89052 2.44983 4.30428 3.12317 4.41195Z"
                      fill="#0D0D12"
                    />
                  </svg>
                  x {kids}
                </span>
                <span className="bg-Aqua-0 border-Aqua-25 flex-center gap-1 rounded-full border px-4 py-2 text-xs font-semibold">
                  <Luggage className="size-4" fill="#000" /> x {luggage}
                </span>
              </div>
            </div>
          )}

          {["ride_offer", "hourly_ride"].includes(request_type) && (
            <div className="col-start gap-2">
              <h4 className="text-Grey-900 text-sm font-medium">
                Transport types
              </h4>
              <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
                {vehicle_category_name}
              </span>
            </div>
          )}

          {request_type === "delivery" && (
            <div className="col-start w-full gap-5">
              <div className="col-start gap-2">
                <h4 className="text-Grey-900 text-sm font-medium">
                  Package types
                </h4>
                <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
                  {package_type}
                </span>
              </div>
              <div className="col-start gap-2">
                <h4 className="text-Grey-900 text-sm font-medium">Comment</h4>
                <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
                  {comment}
                </span>
              </div>
            </div>
          )}
          <RequestMapDisplay from={pickup} to={dropoff} />
        </div>
        <div className="size-full py-5">
          <div className="flex-between w-full">
            <h3 className="text-base font-semibold md:text-lg">Your Offer</h3>
            <span className="bg-Grey-50 text-Grey-600 rounded px-4 py-2 text-sm font-medium">
              {formatLabel(request_type)}
            </span>
          </div>
          <MakeOfferForm
            request_type={request_type}
            recommededPrice={recommended_price}
            id={Number(id)}
          />
        </div>
      </div>
    </section>
  );
}
