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
  const { offers, vehicle_category_details } = data;

  return (
    <div className="col-start w-full gap-4">
      {offers.length === 0 ? (
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <EmptyUI content="No Offers yet" />
        </div>
      ) : (
        offers.map((offer) => (
          <div
            key={offer.id}
            className="border-Grey-50 text-Grey-900 grid w-full grid-cols-1 overflow-hidden rounded-2xl border md:grid-cols-2"
          >
            <div className="flex flex-col items-start justify-start gap-4 px-6 md:flex-row">
              {/* <div className="bg-Grey-25 flex-center min-h-32 w-full md:w-[120px] md:py-12">
                <Image
                  src={offer.car}
                  alt="car image"
                  width={120}
                  height={120}
                  className="h-auto! w-[80%]!"
                />
              </div> */}
              <div className="col-start gap-2 px-4 py-4 md:px-0">
                <h3 className="text-base font-semibold">
                  {offer.carrier_vehicle_name}
                </h3>
                <div className="flex-start gap-2 text-sm font-bold md:text-base">
                  <h5 className="text-lg md:text-xl">
                    {vehicle_category_details.name}
                  </h5>
                  <Image src={User} alt="passengers" />
                  <span>x {vehicle_category_details.no_of_passengers}</span>
                  <Image src={BriefCase} alt="icon" />
                  <span>x {vehicle_category_details.no_of_bags}</span>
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
              <div className="flex-start gap-2">
                {/* <Image src={USA} alt="flag icon" />
              <Image src={Spain} alt="flag icon" /> */}
              </div>
              <div className="flex w-full items-center justify-between gap-2 md:pr-6">
                <h4 className="text-Grey-90 text-base font-bold">
                  USD {offer.offer_price}
                </h4>
                <BookAction
                  data={data}
                  offer={offer}
                  vehicle_category_details={vehicle_category_details}
                />
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
