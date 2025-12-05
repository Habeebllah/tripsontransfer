"use server";

import {
  createVehicleApi,
  deleteVehicleApi,
  updateVehicleApi,
} from "@/services/apis/carrier.api";

export const createVehicleAction = async (body: CarrierVehiclePayload) => {
  try {
    const rsp = await createVehicleApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Added Successfully!",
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

export const deleteVehicleAction = async (id: string) => {
  try {
    const rsp = await deleteVehicleApi(id);
    console.log("🚀 ~ deleteVehicleAction ~ rsp:", rsp);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp.body || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Deleted Successfully!",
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

export const editVehicleAction = async (
  id: string,
  body: CarrierVehiclePayload,
) => {
  try {
    const rsp = await updateVehicleApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp.body.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Updated Successfully!",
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
