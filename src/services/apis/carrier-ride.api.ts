import { Api } from "./api";

export const getAllDriverCompletedOfferApi = async () => {
  return Api.get<DriverOffersResponse>("/ride/driver/offers/completed/", true);
};

export const getAllDriverScheduledOfferApi = async () => {
  return Api.get<DriverOffersResponse>("/ride/driver/offers/scheduled/", true);
};
