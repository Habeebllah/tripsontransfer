"use server";

import {
  completeTripRequestApi,
  passengerConfirmCompletedTripRequestApi,
  passengerConfirmStartTripRequestApi,
  startTripRequestApi,
  tipRequestApi,
  tripFeedbackRequestApi,
} from "@/services/apis/ride-status.api";

export const passengerConfirmStartTripRequestAction = async (
  id: string,
  body: StarTripPayload,
) => {
  try {
    const rsp = await passengerConfirmStartTripRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Start Trip Request Confirmed successfully!",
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

export const passengerConfirmCompletedTripRequestAction = async (
  id: string,
  body: StarTripPayload,
) => {
  try {
    const rsp = await passengerConfirmCompletedTripRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Start Trip Request Confirmed successfully!",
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

export const startTripRequestAction = async (
  id: string,
  body: StarTripPayload,
) => {
  try {
    const rsp = await startTripRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Ride Status Updated successfully!",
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

export const completeTripRequestAction = async (
  id: string,
  body: StarTripPayload,
) => {
  try {
    const rsp = await completeTripRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Ride Status Updated successfully!",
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

export const tripFeedbackRequestAction = async (
  id: string,
  body: FeedbackTripPayload,
) => {
  try {
    const rsp = await tripFeedbackRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Thanks for the Review!",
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

export const tipRequestAction = async (id: string, body: TipPayload) => {
  try {
    const rsp = await tipRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Review submitted successfully!",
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
