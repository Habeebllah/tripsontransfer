"use server";

import {
  createPayoneerPaymentMethodApi,
  createPayoutApi,
  createPaypayPaymentMethodApi,
} from "@/services/apis/payout.api";

export const createPayoutAction = async (body: CreatePayoutPayload) => {
  try {
    const rsp = await createPayoutApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Payout request created successfully!",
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
export const createPaypayPaymentMethodAction = async (
  body: AddPaypalAccountPayload,
) => {
  try {
    const rsp = await createPaypayPaymentMethodApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Paypal payout method details saved successfully.",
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

export const createPayoneerPaymentMethodAction = async (
  body: AddPayoneerAccountPayload,
) => {
  try {
    const rsp = await createPayoneerPaymentMethodApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Payoneer payout method details saved successfully.",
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
