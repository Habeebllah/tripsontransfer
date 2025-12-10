"use server";

import {
  createCarrierIndividualProfileApi,
  createCarrierLegalProfileApi,
  createCarrierPreferredPickupApi,
  createDriverVehicleApi,
  createVehicleApi,
  createVehiclePicturesApi,
  deleteDriverPictureApi,
  deleteDriverVehicleApi,
  deletePreferredPickUpAreaApi,
  deleteVehicleApi,
  pickVehicleDefaultPicturesApi,
  updateDriverVehicleApi,
  updatePreferredPickUpAreaApi,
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

export const createDriverVehicleAction = async (id: string, body: FormData) => {
  try {
    const rsp = await createDriverVehicleApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Driver created Successfully!",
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

export const createVehiclePicturesAction = async (
  id: string,
  body: FormData,
) => {
  try {
    const rsp = await createVehiclePicturesApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Photo Created Successfully!",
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

export const createCarrierPreferredPickupAction = async (
  body: CarrierPreferredPickupAreaPayload,
) => {
  try {
    const rsp = await createCarrierPreferredPickupApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Preferred Pickup Area Saved Successfully!",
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

export const createCarrierLegalProfileAction = async (
  body: CarrierLegalProfilePayload,
) => {
  try {
    const rsp = await createCarrierLegalProfileApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Legal Profile Saved Successfully!",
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

export const createCarrierIndividualProfileAction = async (
  body: CarrierProfilePayload,
) => {
  try {
    const rsp = await createCarrierIndividualProfileApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Individual Profile Saved Successfully!",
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

export const pickVehicleDefaultPicturesAction = async (
  id: string,
  picture_id: string,
) => {
  try {
    const rsp = await pickVehicleDefaultPicturesApi(id, picture_id);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Updated Successfully!",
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

export const editDriverVehicleAction = async (
  id: string,
  body: CarrierVehicleDriverPayload,
) => {
  try {
    const rsp = await updateDriverVehicleApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp.body.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Updated Successfully!",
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

export const editCarrierPreferredPickupAction = async (
  id: string,
  body: CarrierPreferredPickupAreaPayload,
) => {
  try {
    const rsp = await updatePreferredPickUpAreaApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Preferred Pickup Area Updated Successfully!",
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

    if (!rsp.ok) {
      return {
        error: true,
        message: "Something went wrong",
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

export const deleteDriverVehicleAction = async (id: string) => {
  try {
    const rsp = await deleteDriverVehicleApi(id);

    if (!rsp.ok) {
      return {
        error: true,
        message: "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Deleted Successfully!",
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

export const deleteDriverPictureAction = async (id: string) => {
  try {
    const rsp = await deleteDriverPictureApi(id);

    if (!rsp.ok) {
      return {
        error: true,
        message: "Something went wrong",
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

export const deletePreferredPickupAreaAction = async (id: string) => {
  try {
    const rsp = await deletePreferredPickUpAreaApi(id);

    if (!rsp.ok) {
      return {
        error: true,
        message: "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Preferred Area Deleted Successfully!",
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
