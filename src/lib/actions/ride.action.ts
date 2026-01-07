"use server";

import {
  acceptRideOfferRequestApi,
  cancelOfferRequestApi,
  createDeliveryOfferRequestApi,
  createHourlyOfferRequestApi,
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
  console.log("🚀 ~ createRidesRequestAction ~ body:", body)
  try {
    const rsp = await createRidesRequestApi(body);
    console.log("🚀 ~ createRidesRequestAction ~ rsp:", rsp)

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

export const createRideOfferRequestAction = async (
  body: RideOfferRequestPayload,
) => {
  try {
    const rsp = await createRideOfferRequestApi(body);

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

export const createHourlyOfferRequestAction = async (
  body: HourlyOfferRequestPayload,
) => {
  try {
    const rsp = await createHourlyOfferRequestApi(body);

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

export const createDeliveryOfferRequestAction = async (
  body: DeliveryOfferRequestPayload,
) => {
  try {
    const rsp = await createDeliveryOfferRequestApi(body);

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

export const acceptRideOfferRequestAction = async (offer_id: string) => {
  try {
    const rsp = await acceptRideOfferRequestApi(offer_id);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Offer accepted successfully!",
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

export const rejectOfferRequestAction = async (
  id: string,
  body: CancelTripPayload,
) => {
  try {
    const rsp = await cancelOfferRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Offer cancelled successfully!",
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
