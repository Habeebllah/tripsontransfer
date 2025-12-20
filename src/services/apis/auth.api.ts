import { Api } from "./api";

export const loginRegisterEmailApi = async (body: LoginRegisterEmail) => {
  return Api.post<LoginRegisterEmail, LoginRegisterEmail>(
    "/user/login-register-email/",
    body,
  );
};

export const loginRegisterPhoneApi = async (body: LoginRegisterPhone) => {
  return Api.post<LoginRegisterPhone, LoginRegisterPhone>(
    "/user/login-register-phone/",
    body,
  );
};

export const loginGoogleApi = async (body: LoginGoogle) => {
  return Api.post<LoginGoogle, LoginGoogleResponse>(
    "/user/login-register-google/",
    body,
  );
};

export const verifyPhoneNumberApi = async (body: VerifyPhone) => {
  return Api.post<VerifyPhone, VerifyOTPResponse>(
    "/user/phone-otp-verify/",
    body,
  );
};

export const verifyUserApi = async (body: VerifyUserBody) => {
  return Api.get<VerifyOTPResponse>(`/user/email-otp-verify/?otp=${body.otp}`);
};

export const resendVerifyOtpApi = async (body: LoginRegisterEmail) => {
  return Api.get<ApiResponse>(
    `/user/email-resend-otp-verify/?email=${body.email}`,
  );
};

export const resendPhoneVerifyOtpApi = async (body: LoginRegisterPhone) => {
  return Api.post<LoginRegisterPhone, LoginRegisterPhone>(
    "/user/phone-resend-otp/",
    body,
  );
};


export const logoutApi = async () => {
  return Api.post<object, { success: boolean; message: string }>(
    "/user/logout/",
    {},
    true,
  );
};

export const getUserApi = async () => {
  return Api.get<UserProfileResponse>("/user/profile/", true);
};

export const updateUserApi = async (body: FormData) => {
  return Api.patch<FormData, LoginGoogle>("/user/profile/", body, true);
};
