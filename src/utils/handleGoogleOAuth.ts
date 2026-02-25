import { useGoogleAuth } from "../hooks/useGoogleAuth";

export default function handleGoogleOAuth() {
  // Trigger Google OAuth flow
  useGoogleAuth();
}
