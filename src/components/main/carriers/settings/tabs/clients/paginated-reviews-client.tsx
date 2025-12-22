"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import GetUserName from "@/components/main/header/get-user-name";
import { Star } from "lucide-react";

export default function PaginatedReviewsClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<FeedbackResult>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6 w-full">
      {paginatedData.data.map((review) => (
        <div
          key={review.id}
          className="col-start border-Grey-50 w-full gap-4 rounded-lg border p-4"
        >
          <div className="flex-start gap-4">
            <GetUserName
              fullName={review.passenger_name}
              className="bg-Aqua-300! size-10 text-sm font-medium md:text-base text-white!"
            />
            <div className="col-start gap-2">
              <h3 className="text-sm font-medium">{review.passenger_name}</h3>
              <span className="text-Grey-600 text-xs font-normal">
                Order ID:{" "}
                <span className="text-Grey-400 font-normal">
                  {" "}
                  {review.book_id}
                </span>
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between w-full">
            <div className="flex-start gap-1">
              {[...Array(5)].map((_, index) => {
                const starIndex = index + 1;
                const isFilled = starIndex <= review.overall_rating;

                return (
                  <Star
                    key={starIndex}
                    size={16}
                    fill={isFilled ? "#ffbe4c" : "none"}
                    color={isFilled ? "#ffbe4c" : "#EEEFF2"}
                  />
                );
              })}
              <span className="text-xs font-normal text-yellow-800">
               {review.overall_rating.toFixed(1)} Ratings
              </span>
            </div>
            <span className="text-xs font-normal">
              {review.created_at.slice(0, 10)}
            </span>
          </div>
          <p className="text-Grey-700 text-xs font-normal">{review.comment}</p>
        </div>
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
