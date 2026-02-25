import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { handleGoogleResponse } from "../api/userApi";

export function useGoogleAuth() {
  const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        console.log("🔵 [GOOGLE] Starting handleGoogleResponse...");
        const result = await handleGoogleResponse(response);
        console.log("✅ [GOOGLE] Google login successful", result);
        console.log(
          "🔍 [GOOGLE] Checking localStorage after handleGoogleResponse:"
        );
        console.log(
          "   - token:",
          localStorage.getItem("token") ? "EXISTS" : "NOT FOUND"
        );
        console.log(
          "   - refreshToken:",
          localStorage.getItem("refreshToken") ? "EXISTS" : "NOT FOUND"
        );
        console.log(
          "   - userData:",
          localStorage.getItem("userData") ? "EXISTS" : "NOT FOUND"
        );

        // Navigate to user dashboard after successful login
        // Pass user data in state to avoid refetching
        if (result?.user?._id) {
          navigate(`/users/${result.user._id}`, {
            state: { user: result.user, skipFetch: true },
          });
        }
      } catch (error) {
        console.error("❌ [GOOGLE] Google login failed", error);
      }
    },
    onError: (error) => {
      console.error("Google OAuth error", error);
    },
    flow: "auth-code",
  });

  return { login };
}
