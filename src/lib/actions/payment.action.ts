"use server";

import {
  createPaymentPayPalValidationApi,
  createPaymentValidationApi,
} from "@/services/apis/payment.api";

export const createPaymentValidationAction = async (
  body: PaymentInfoPayload,
) => {
  try {
    const rsp = await createPaymentValidationApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message:
        "Payment validated successfully. Offer accepted and request confirmed.",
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

export const createPaymentPayPalValidationAction = async (
  body: PaypalPaymentInfoPayload,
) => {
  console.log("🚀 ~ createPaymentPayPalValidationAction ~ body:", body);
  try {
    const rsp = await createPaymentPayPalValidationApi(body);
    console.log("🚀 ~ createPaymentPayPalValidationAction ~ rsp:", rsp);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message:
        "Payment validated successfully. Offer accepted and request confirmed.",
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
