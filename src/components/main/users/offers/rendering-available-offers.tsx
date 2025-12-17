import Image from "next/image";
import BriefCase from "/public/svgs/briefcase.svg";
import User from "/public/svgs/user.svg";
import BookAction from "./actions/book-action";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { OFFER_FEATURE_MAP, VEHICLES_OFFERS } from "@/mocks/constants";

export default function RenderingAvailableOffers({
  data,
}: {
  data: TripPageOffer;
}) {
  console.log("🚀 ~ RenderingAvailableOffers ~ data:", data);
  const { offers, vehicle_category_details, currency } = data;

  return (
    <div className="col-start w-full gap-4">
      {offers.length === 0 ? (
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <EmptyUI content="No Offers yet" />
        </div>
      ) : (
        offers.map((offer) => {
          const primaryPicture = offer.vehicle_pictures.find(
            (picture) => picture.is_primary,
          );
          return (
            <div
              key={offer.id}
              className="border-Grey-50 text-Grey-900 grid w-full grid-cols-1 overflow-hidden rounded-2xl border md:grid-cols-2"
            >
              <div className="flex flex-col items-start justify-start gap-4 md:flex-row">
                <div className="bg-Grey-25 flex-center relative min-h-44 w-full md:min-h-32 md:w-[180px] md:py-12">
                  <Image
                    src={primaryPicture?.url ?? "/svgs/no-ride.svg"}
                    alt="car image"
                    fill
                  />
                </div>
                <div className="col-start gap-2 px-4 py-4 md:px-0">
                  <h3 className="text-base font-semibold">
                    {offer.carrier_vehicle_name}
                  </h3>
                  <div className="flex-start gap-2 text-sm font-bold md:text-base">
                    <h5 className="text-lg md:text-xl">
                      {vehicle_category_details.name}
                    </h5>
                    <Image src={User} alt="passengers" />
                    <span>x {offer.vehicle_details.no_of_passengers}</span>
                    <Image src={BriefCase} alt="icon" />
                    <span>x {offer.vehicle_details.no_of_luggage}</span>
                  </div>
                  <div className="flex-start gap-3">
                    {VEHICLES_OFFERS.filter((feature) => {
                      const backendField = OFFER_FEATURE_MAP[feature.value];
                      return offer[backendField] === true;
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

              <div className="flex h-full w-full flex-col gap-6 px-4 pb-6 md:flex-row md:items-center md:justify-between md:pb-0">
                <div className="flex w-full items-center justify-between gap-2 md:pr-6">
                  <h4 className="text-Grey-90 text-base font-bold">
                    {currency} {offer.total_price}
                  </h4>
                  <BookAction data={data} offer={offer} />
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
