import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { mapToPaginatedResult } from "@/lib/pagination";
import { getDriverFeedbacksApi } from "@/services/apis/driver-feedback.api";
import PaginatedReviewsClient from "./clients/paginated-reviews-client";

export default async function ReviewsTab({ page }: { page: number }) {
  const rsp = await getDriverFeedbacksApi();
  console.log("🚀 ~ ReviewsTab ~ rsp:", rsp);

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

  const paginatedReviewsData = mapToPaginatedResult(rsp.body, page);

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Reviews</h2>
      <div className="col-start w-full gap-4">
        {paginatedReviewsData.data.length === 0 ? (
          <EmptyUI
            iconSource="/svgs/review.svg"
            content="No reviews added yet"
          />
        ) : (
          <PaginatedReviewsClient paginatedData={paginatedReviewsData} />
        )}
      </div>
    </div>
  );
}
