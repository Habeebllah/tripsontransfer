"use client";

import { contactUsApi, deleteAccountApi } from "@/services/apis/app.api";

export const contactUsAction = async (body: ContactUsPayload) => {
  try {
    const rsp = await contactUsApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Message sent successfully!",
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const deleteAccountAction = async (body: DeleteAccountPayload) => {
  try {
    const rsp = await deleteAccountApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "Account deletion request submitted successfully.",
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};
