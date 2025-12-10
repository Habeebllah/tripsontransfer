import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { Star } from "lucide-react";

export default function ReviewsTab() {
  const reviews = [] as string[];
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
          reviews.map((_, index) => (
            <div
              key={index}
              className="col-start border-Grey-50 w-full gap-4 rounded-lg border p-4"
            >
              <div className="flex-start gap-4">
                <div className="bg-Secondary-200 flex-center size-10 rounded-full text-sm font-medium md:text-base">
                  <span>JD</span>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-sm font-medium">
                    Cheyenne Passaquindici Arcand
                  </h3>
                  <span className="text-Grey-600 text-xs font-normal">
                    Order ID:{" "}
                    <span className="text-Grey-400 font-normal"> UG7YG76</span>
                  </span>
                </div>
              </div>
              <div className="flex-between w-full">
                <div className="flex-start gap-1">
                  {[...Array(5)].map((_, index) => {
                    index += 1;
                    return (
                      <div key={index}>
                        <Star
                          size={16}
                          fill={`${index <= 1 ? "#ffbe4c" : "#F8F9FB"}`}
                          color={`${index <= 1 ? "#ffbe4c" : "#EEEFF2"}`}
                        />
                      </div>
                    );
                  })}
                  <span className="text-xs font-normal text-yellow-800">
                    Ratings
                  </span>
                </div>
                <span className="text-xs font-normal">01-06-2021</span>
              </div>
              <p className="text-Grey-700 text-xs font-normal">
                Nibh tortor odio sapien metus tortor nec et. Ultrices sed
                ultrices nulla eu bibendum vitae diam turpis.
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
