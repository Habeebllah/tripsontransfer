"use server";

import {
  loginRegisterEmailApi,
  loginRegisterPhoneApi,
  resendVerifyOtpApi,
  verifyUserApi,
} from "@/services/apis/auth.api";
import { logout, setCookie } from "@/services/sessions";

export const loginRegisterEmailAction = async (body: LoginRegisterEmail) => {
  try {
    const rsp = await loginRegisterEmailApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "OTP Requested successfully",
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const loginRegisterPhoneAction = async (body: LoginRegisterPhone) => {
  try {
    const rsp = await loginRegisterPhoneApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "OTP Requested successfully",
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const verifyEmailAction = async (body: VerifyUserBody) => {
  try {
    const rsp = await verifyUserApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    await setCookie({ access_token: rsp?.body.tokens.access });

    return {
      error: false,
      message: rsp?.body?.message || "Account verified successfully",
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const sendOTPAction = async (body: LoginRegisterEmail) => {
  try {
    const rsp = await resendVerifyOtpApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: rsp?.body?.message,
    };
  } catch (error) {
    console.log(error);

    return {
      error: true,
      message: "Something went wrong",
    };
  }
};

export const logoutAction = async () => {
  await logout();
};
