"use server";

import { createPaymentValidationApi } from "@/services/apis/payment.api";

export const createPaymentValidationAction = async (
  body: PaymentInfoPayload,
) => {
  console.log("🚀 ~ createPaymentValidationAction ~ body:", body);
  try {
    const rsp = await createPaymentValidationApi(body);
    console.log("🚀 ~ createPaymentValidationAction ~ rsp:", rsp);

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
