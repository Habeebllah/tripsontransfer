import { useGoogleLogin } from "@react-oauth/google";
import { appleAuthHelpers } from "react-apple-signin-auth";
import { loginAppleAction, loginGoogleAction } from "@/lib/actions/auth.action";
import { useState } from "react";

interface UseSocialHooksProps {
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

interface AppleSignInResponse {
  authorization: {
    state?: string;
    code: string;
    id_token: string;
  };
  user?: {
    email: string;
    name: {
      firstName: string;
      lastName: string;
    };
  };
}

export const useSocialHooks = ({
  onSuccess,
  onError,
}: UseSocialHooksProps = {}) => {
  const [isSubmittingApple, setIsSubmittingApple] = useState(false);
  const [isSubmittingGoogle, setIsSubmittingGoogle] = useState(false);
  const loginGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setIsSubmittingGoogle(true);
        const res = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          },
        );
        const userInfo = await res.json();

        if (userInfo.email_verified === false) {
          onError?.(
            "Invalid Google Account, Kindly use a verified Google Account",
          );
          return;
        }

        const result = await loginGoogleAction({
          email: userInfo.email,
          fullname: userInfo.name,
          password: userInfo.sub,
        });

        if (result.error) {
          onError?.(result.message);
        } else {
          onSuccess?.(result.message);
        }
      } catch (error) {
        console.error(
          "Failed to fetch user info or perform backend login:",
          error,
        );
        onError?.("An unexpected error occurred during Google login.");
      } finally {
        setIsSubmittingGoogle(false);
      }
    },
    onError: (error) => {
      console.error("Google Login Failed:", error);
      onError?.("Google Login Failed: " + error);
    },
  });

  const loginApple = async () => {
    await appleAuthHelpers.signIn({
      authOptions: {
        clientId: process.env.NEXT_PUBLIC_APPLE_CLIENT_ID || "",
        scope: "email name",
        redirectURI: process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI || "",
        usePopup: true,
        nonce: "nonce",
      },
      onSuccess: async (response: AppleSignInResponse) => {
        console.log("🚀 ~ loginApple ~ response:", response);
        if (!response) return;
        try {
          setIsSubmittingApple(true);

          const result = await loginAppleAction({
            email: response.user?.email || "",
            fullname:
              `${response.user?.name.firstName} ${response.user?.name.lastName}` ||
              "",
            password: response.authorization.id_token,
          });
          if (result.error) {
            onError?.(result.message);
          } else {
            onSuccess?.(result.message);
          }
        } catch (error) {
          console.error("Failed to perform backend login with Apple:", error);
          onError?.("An unexpected error occurred during Apple login.");
        } finally {
          setIsSubmittingApple(false);
        }
      },
      onError: () => {
        onError?.("Apple Login Failed");
      },
    });
  };

  return { loginGoogle, loginApple, isSubmittingGoogle, isSubmittingApple };
};
