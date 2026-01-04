"use server";

import { sendPassengerNoShowProofApi } from "@/services/apis/carrier-ride.api";

export const sendPassengerNoShowProofAction = async (body: FormData) => {
  console.log("🚀 ~ sendPassengerNoShowProofAction ~ body:", body);
  try {
    const rsp = await sendPassengerNoShowProofApi(body);
    console.log("🚀 ~ sendPassengerNoShowProofAction ~ rsp:", rsp);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Sent Successfully!",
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
