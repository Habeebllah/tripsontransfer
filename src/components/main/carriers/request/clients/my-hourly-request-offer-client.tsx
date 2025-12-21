"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import HourlyRequestOfferCard from "../hourly-request-offer-card";

export default function MyHourlyRequestOfferClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<HourlyOfferDetail>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6">
      {paginatedData.data.map((offer) => (
        <HourlyRequestOfferCard offer={offer} key={offer.id} />
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
