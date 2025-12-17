"use server"

import { startTripRequestApi } from "@/services/apis/ride-status.api";

export const startTripRequestAction = async (id: string, body: StarTripPayload) => {
  console.log("🚀 ~ startTripRequestAction ~ body:", body)
  try {
    const rsp = await startTripRequestApi(id, body);
    console.log("🚀 ~ startTripRequestAction ~ rsp:", rsp)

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