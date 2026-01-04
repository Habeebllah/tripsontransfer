import { Api } from "./api";

export const getAllDriverCompletedOfferApi = async () => {
  return Api.get<DriverOffersResponse>("/ride/driver/offers/completed/", true);
};

export const getAllDriverScheduledOfferApi = async () => {
  return Api.get<DriverOffersResponse>("/ride/driver/offers/scheduled/", true);
};

export const getSingleDriverCompletedOfferApi = async (
  id: string,
  offer_type?: RequestType,
) => {
  let reqUrl = `/ride/driver/offers/completed/${id}/`;
  if (offer_type) {
    reqUrl += `?offer_type=${encodeURIComponent(offer_type)}`;
  }

  return Api.get<DriverOffer>(reqUrl, true);
};

export const getSingleDriverScheduledOfferApi = async (
  id: string,
  offer_type?: RequestType,
) => {
  let reqUrl = `/ride/driver/offers/scheduled/${id}/`;
  if (offer_type) {
    reqUrl += `?offer_type=${encodeURIComponent(offer_type)}`;
  }

  return Api.get<DriverOffer>(reqUrl, true);
};

export const sendPassengerNoShowProofApi = async (body: FormData) => {
  return Api.post<FormData, NoShowProof>("/ride/no-show-proof/", body, true);
};
