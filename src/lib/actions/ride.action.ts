"use server";

import {
  createRideDeliveryRequestApi,
  createRideHourlyRequestApi,
  createRideOfferRequestApi,
  createRidesRequestApi,
} from "@/services/apis/ride.api";

export const createRideDeliveryRequestAction = async (
  body: DeliveryRequestPayload,
) => {
  try {
    const rsp = await createRideDeliveryRequestApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Delivery request created successfully!",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const createRideHourlyRequestAction = async (
  body: HourlyRequestPayload,
) => {
  try {
    const rsp = await createRideHourlyRequestApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Hourly request created successfully!",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const createRidesRequestAction = async (body: RidesRequestPayload) => {
  try {
    const rsp = await createRidesRequestApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Ride request created successfully!",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const createRideOfferRequestAction = async (body: RideOfferRequestPayload) => {
  console.log("🚀 ~ createRideOfferRequestAction ~ body:", body)
  try {
    const rsp = await createRideOfferRequestApi(body);
    console.log("🚀 ~ createRideOfferRequestAction ~ rsp:", rsp)

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Offer made successfully!",
      data: rsp.body,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};
