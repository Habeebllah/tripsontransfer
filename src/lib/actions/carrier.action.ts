"use server";

import {
  cancelTripRequestApi,
  createCarrierIndividualProfileApi,
  createCarrierLegalProfileApi,
  createCarrierPreferredPickupApi,
  createDigitalPassportPhotoApi,
  createDriverLicenseBackApi,
  createDriverLicenseFrontApi,
  createDriverVehicleApi,
  createSelfieWithDriversLicenseApi,
  createVehicleApi,
  createVehicleInsuranceApi,
  createVehiclePicturesApi,
  createVehicleRegistrationCertificateApi,
  createVehicleSafetyInspectionApi,
  createVehicleTypeApi,
  deleteDriverPictureApi,
  deleteDriverVehicleApi,
  deletePreferredPickUpAreaApi,
  deleteVehicleApi,
  getVehicleTypeApi,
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
      message: "Preferred Operating Countries & Provinces/States Saved Successfully!",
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

export const createDigitalPassportPhotoAction = async (body: FormData) => {
  try {
    const rsp = await createDigitalPassportPhotoApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Digital Passport Photo Submitted Successfully!",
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

export const createDriverLicenseBackAction = async (body: FormData) => {
  try {
    const rsp = await createDriverLicenseBackApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Driver License Back Photo Submitted Successfully!",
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
export const createDriverLicenseFrontAction = async (body: FormData) => {
  try {
    const rsp = await createDriverLicenseFrontApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Driver License Front Photo Submitted Successfully!",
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
export const createSelfieWithDriversLicenseAction = async (body: FormData) => {
  try {
    const rsp = await createSelfieWithDriversLicenseApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Selfie With Drivers License Submitted Successfully!",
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
export const createVehicleInsuranceAction = async (body: FormData) => {
  try {
    const rsp = await createVehicleInsuranceApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Insurance Submitted Successfully!",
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
export const createVehicleRegistrationCertificateAction = async (
  body: FormData,
) => {
  try {
    const rsp = await createVehicleRegistrationCertificateApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Registration Certificate Submitted Successfully!",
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

export const createVehicleSafetyInspectionAction = async (body: FormData) => {
  try {
    const rsp = await createVehicleSafetyInspectionApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Safety Inspection Submitted Successfully!",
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

export const createVehicleTypeAction = async (body: VehiclTypePayload) => {
  try {
    const rsp = await createVehicleTypeApi(body);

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

export const getVehicleTypeAction = async () => {
  try {
    const rsp = await getVehicleTypeApi();

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Vehicle Type Fetched Successfully!",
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

export const cancelTripRequestAction = async (
  id: string,
  body: CancelTripPayload,
) => {
  try {
    const rsp = await cancelTripRequestApi(id, body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Trip request cancelled successfully!",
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
      message: "Preferred Operating Countries & Provinces/States Updated Successfully!",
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
