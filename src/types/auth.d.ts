type AuthOption = "choose" | "email" | "phone" | "verify";

type LoginGoogle = {
  email: string;
  password: string;
  fullname: string;
};

type LoginGoogleResponse = ApiResponse & {
  email: string;
  phone: string;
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

type VerifyPhone = {
  phone: string;
  otp: string;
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

type VerifyOTPResponse = ApiResponse & LoginGoogleResponse;

type Login = {
  identifier: string;
  password: string;
};

type UserDataAndAccessToken = {
  tokens: ApiTokens;
  email?: string;
  fullname?: string;
  profile_picture?: string;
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

type UserProfile = {
  id: number;
  email: string;
  fullname: string;
  phone: string;
  address: string;
  profile_picture?: string | null;
  profile_pix?: string | null;
  emailverified: boolean;
  phoneverification: boolean;
  passenger_profile_completed: boolean;
  carrier_profile_completed: boolean;
  is_driver: boolean;
  is_passenger: boolean;
  is_business: boolean;
  is_agent: boolean;
  created_at: string;
  profile_created_at: string;
  profile_updated_at: string;
};

type UserProfileResponse = ApiResponse & {
  message: string;
  data: UserProfile;
};
