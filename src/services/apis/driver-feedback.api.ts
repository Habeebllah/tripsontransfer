import { Api } from "./api";

export const getDriverFeedbacksApi = async (
  params?: GetDriverFeedbacksParams,
) => {
  let reqUrl = `/carrier/feedbacks/`;

  if (params?.request_type) {
    reqUrl += `?request_type=${encodeURIComponent(params.request_type)}`;
  }

  if (params?.min_rating) {
    reqUrl += `&min_rating=${encodeURIComponent(params.min_rating)}`;
  }

  if (params?.status) {
    reqUrl += `&status=${encodeURIComponent(params.status)}`;
  }

  if (params?.ordering) {
    reqUrl += `&ordering=${encodeURIComponent(params.ordering)}`;
  }

  if (params?.page) {
    reqUrl += `&page=${encodeURIComponent(params.page)}`;
  }
  if (params?.page_size) {
    reqUrl += `&page_size=${encodeURIComponent(params.page_size)}`;
  }

  return Api.get<DriverFeedbacksResponse>(reqUrl, true);
};
