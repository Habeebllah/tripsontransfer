"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import DeliveryRequestOfferCard from "../delivery-request-offer-card";

export default function MyDeliveryRequestOfferClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<DeliveryOfferDetail>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6 w-full">
      {paginatedData.data.map((offer) => (
        <DeliveryRequestOfferCard offer={offer} key={offer.id} />
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
