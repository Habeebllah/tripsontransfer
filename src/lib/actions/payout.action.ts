"use server";

import { createPayoutApi } from "@/services/apis/payout.api";

export const createPayoutAction = async (body: CreatePayoutPayload) => {
  console.log("🚀 ~ createPayoutAction ~ body:", body)
  try {
    const rsp = await createPayoutApi(body);
    console.log("🚀 ~ createPayoutAction ~ rsp:", rsp)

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