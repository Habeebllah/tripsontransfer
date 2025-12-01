type AuthOption = "choose" | "email" | "phone" | "verify";

type LoginGoogle = {
  email: string;
  password: string;
  fullname: string; 
};

type LoginGoogleResponse = ApiResponse & {
  email: string;
  fullname: string;
  tokens: ApiTokens;
  googleToken: GoogleToken; 
};

type ApiTokens = {
  refresh: string;
  access: string;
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

type ApiResponse = {
  success: boolean;
  statusCode?: number;
  message: string;
};

type SendOTP = {
  email: string;
};

type VerifyOTP = {
  email: string;
  otp: string;
};

type VerifyOTPResponse = ApiResponse & LoginGoogleResponse; // Keep this as is for now

type Login = {
  identifier: string;
  password: string;
};

type UserDataAndAccessToken = {
  tokens: ApiTokens;
  email?: string;
  fullname?: string;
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
