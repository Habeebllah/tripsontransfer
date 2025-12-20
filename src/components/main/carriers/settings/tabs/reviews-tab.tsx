import GetUserName from "@/components/main/header/get-user-name";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getDriverFeedbacksApi } from "@/services/apis/driver-feedback.api";
import { Star } from "lucide-react";

export default async function ReviewsTab() {
  const rsp = await getDriverFeedbacksApi();
  console.log("🚀 ~ ReviewsTab ~ rsp:", rsp)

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

  const reviews = rsp.body.results;
  console.log("🚀 ~ ReviewsTab ~ reviews:", reviews);

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Reviews</h2>
      <div className="col-start w-full gap-4">
        {reviews.length === 0 ? (
          <EmptyUI
            iconSource="/svgs/review.svg"
            content="No reviews added yet"
          />
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="col-start border-Grey-50 w-full gap-4 rounded-lg border p-4"
            >
              <div className="flex-start gap-4">
                <GetUserName
                  fullName={review.passenger_name}
                  className="bg-Secondary-200 size-10 text-sm font-medium md:text-base"
                />
                <div className="col-start gap-2">
                  <h3 className="text-sm font-medium">
                    {review.passenger_name}
                  </h3>
                  <span className="text-Grey-600 text-xs font-normal">
                    Order ID:{" "}
                    <span className="text-Grey-400 font-normal">
                      {" "}
                      {review.book_id}
                    </span>
                  </span>
                </div>
              </div>
              <div className="flex-between w-full">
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
                    Ratings
                  </span>
                </div>
                <span className="text-xs font-normal">
                  {review.created_at.slice(0, 10)}
                </span>
              </div>
              <p className="text-Grey-700 text-xs font-normal">
                {review.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
