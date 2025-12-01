type AuthOption = "choose" | "email" | "phone" | "verify";

type LoginGoogle = {
  email: string;
  password: string;
};

type LoginGoogleResponse = {
  email: string;
  password: string;
  fullname: string;
  tokens: {
    refresh: string;
    access: string;
  };
};

type LoginRegisterEmail = {
  email: string;
};

type LoginRegisterPhone = {
  phone: string;
};

type VerifyUserBody = {
  otp: string;
};


type EncryptData =
  | {
      userData: UserDataAndAccessToken;
      expires: Date;
    }
  | {
      googleToken: GoogleToken;
      expires: Date;
    };

type UserSession = {
  userData: UserDataAndAccessToken;
  expires: Date;
  iat: number;
  exp: number;
};

type ResetPassword = {
  email: string;
  otp: string;
  password: string;
};

type UpdatePassword = {
  oldPassword: string;
  newPassword: string;
};

type ApiResponse = {
  success: boolean;
  statusCode?: number;
  message: string;
};

type SendOTP = {
  email: string;
};

type SendOTP = {
  email: string;
};

type VerifyOTP = {
  email: string;
  otp: string;
};

type VerifyOTPResponse = ApiResponse & LoginGoogleResponse;

type Login = {
  identifier: string;
  password: string;
};

type UserData = {
  id: string;
  fullname?: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

type AccessToken = { accessToken: string };

type AuthResponse = ApiResponse & { user: UserData } & AccessToken;

type UserDataAndAccessToken = {
  access_token: string;
  user?: UserData;
};

type RequestPasswordReset = {
  identifier: string;
};

type ActionFormStatus = {
  error: boolean;
  message: string;
};

type GoogleSession = {
  token: GoogleToken;
  expires: Date;
  iat: number;
  exp: number;
};

type GoogleToken = {
  access_token: string;
  refresh_token: string;
  scope: string;
  token_type: string;
  id_token: string;
  expires_date: number;
};
