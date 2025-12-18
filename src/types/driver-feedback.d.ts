interface GetDriverFeedbacksParams {
  request_type?: OriginalRequestType;
  min_rating?: number;
  status?: "published" | "pending" | "hidden";
  ordering?: "newest" | "oldest" | "rating_high" | "rating_low";
  page?: number;
  page_size?: number;
}

interface FeedbackRequestDetails {
  pickup: string;
  dropoff: string;
}

interface FeedbackResult {
  id: number;
  request_type: OriginalRequestType;
  book_id: string;
  passenger_name: string;
  overall_rating: number;
  comment: string;
  request_details: FeedbackRequestDetails;
  created_at: string;
}

interface RatingDistribution {
  "1": number;
  "2": number;
  "3": number;
  "4": number;
  "5": number;
}

interface DriverFeedbacksResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: FeedbackResult[];
  average_rating: number;
  total_feedbacks: number;
  rating_distribution: RatingDistribution;
}
