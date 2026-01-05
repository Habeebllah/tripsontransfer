"use server";

import {
  loginGoogleApi,
  loginRegisterEmailApi,
  loginRegisterPhoneApi,
  resendPhoneVerifyOtpApi,
  resendVerifyOtpApi,
  updateUserApi,
  verifyPhoneNumberApi,
  verifyUserApi,
} from "@/services/apis/auth.api";
import {
  clearGoogleCookie,
  logout,
  setCookie,
  setGoogleCookie,
} from "@/services/sessions";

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

export const verifyPhoneNumberAction = async (body: VerifyPhone) => {
  try {
    const rsp = await verifyPhoneNumberApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    await setCookie({
      tokens: rsp?.body.tokens,
      email: rsp?.body.email,
      fullname: rsp?.body.fullname,
    });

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

export const verifyEmailAction = async (body: VerifyUserBody) => {
  try {
    const rsp = await verifyUserApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    await setCookie({
      tokens: rsp?.body.tokens,
      email: rsp?.body.email,
      fullname: rsp?.body.fullname,
    });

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

export const loginGoogleAction = async (body: LoginGoogle) => {
  try {
    const rsp = await loginGoogleApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    await setGoogleCookie(rsp?.body?.googleToken);

    await setCookie({
      tokens: rsp?.body?.tokens,
      email: rsp?.body?.email,
      fullname: rsp?.body?.fullname,
    });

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

export const loginAppleAction = async () => {
  try {
    // const rsp = await loginGoogleApi(body);
    // if (!rsp.ok) {
    //   return {
    //     error: true,
    //     message: rsp?.body?.message || "Something went wrong",
    //   };
    // }
    // await setCookie({
    //   tokens: rsp?.body?.tokens,
    //   email: rsp?.body?.email,
    //   fullname: rsp?.body?.fullname,
    // });
    // return {
    //   error: false,
    //   message: rsp?.body?.message || "Account verified successfully",
    // };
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

export const sendPhoneOTPAction = async (body: LoginRegisterPhone) => {
  try {
    const rsp = await resendPhoneVerifyOtpApi(body);

    if (!rsp.ok) {
      return {
        error: true,
        message: rsp?.body?.message || "Something went wrong",
      };
    }

    return {
      error: false,
      message: "OTP Sent successfully",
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
  await Promise.all([logout(), clearGoogleCookie()]);
};

export const updateUserInfoAction = async (payload: FormData) => {
  try {
    const response = await updateUserApi(payload);

    if (!response.ok) {
      return {
        error: true,
        message: response.body.message,
      };
    }
    return {
      error: false,
      message: "Updated Successfully",
    };
  } catch {
    return {
      error: true,
      message: "Internal server error",
    };
  }
};
