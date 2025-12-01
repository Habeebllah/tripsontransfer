import { useGoogleLogin } from "@react-oauth/google";
import { loginGoogleAction } from "@/lib/actions/auth.action";

interface UseSocialHooksProps {
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

export const useSocialHooks = ({
  onSuccess,
  onError,
}: UseSocialHooksProps = {}) => {
  const loginGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log("Google Login token response:", tokenResponse);
      try {
        const res = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          },
        );
        const userInfo = await res.json();
        console.log("Google User Info:", userInfo);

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
          onSuccess?.("Registered Successfully");
          console.log("Google login successful:", result.message);
        }
      } catch (error) {
        console.error(
          "Failed to fetch user info or perform backend login:",
          error,
        );
        onError?.("An unexpected error occurred during Google login.");
      }
    },
    onError: (error) => {
      console.error("Google Login Failed:", error);
      onError?.("Google Login Failed: " + error);
    },
  });

  return { loginGoogle };
};
