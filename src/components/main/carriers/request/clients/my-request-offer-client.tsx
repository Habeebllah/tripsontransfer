"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import MyRequestOfferCard from "../my-request-offer-card";
import Pagination from "@/components/ui/pagination/pagination";

export default function MyRequestOfferClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<RideOfferDetail>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6">
      {paginatedData.data.map((offer) => (
        <MyRequestOfferCard key={offer.id} offer={offer} />
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
