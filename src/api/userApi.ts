import { removeToken, setToken } from "../utils/auth";
import { publicAxios, privateAxios } from "./AxiosInstance";

// Define response types for better type safety
interface AuthResponse {
  token?: string;
  accessToken?: string;
  user: {
    _id: string;
    username: string;
    email: string;
    avatar?: string;
    rooms?: any[];
  };
  refreshToken?: string;
  message?: string;
}

interface UserResponse {
  user: {
    _id: string;
    username: string;
    email: string;
    avatar?: string;
    profilePic?: string;
    status?: string;
    rooms?: any[];
  };
}

interface SearchUsersResponse {
  users: {
    _id: string;
    username: string;
    email: string;
    profilePic?: string;
    status?: string;
  }[];
  count: number;
}

const handleLogin = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const response = await publicAxios.post<{ data: AuthResponse }>(
      "/api/users/login",
      {
        email,
        password,
      }
    );

    const data = response.data.data;

    if (data.token) {
      setToken("token", data.token);
      if (data.refreshToken) {
        setToken("refreshToken", data.refreshToken);
      }
    }
    setToken("userData", JSON.stringify(data.user));
    return data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || "Login failed";
    throw new Error(errorMessage);
  }
};

const handleSignUp = async (
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const response = await publicAxios.post<{ data: AuthResponse }>(
      "/api/users/signup",
      {
        username,
        email,
        password,
      }
    );

    const data = response.data.data;

    if (data.token) {
      setToken("token", data.token);
      if (data.refreshToken) {
        setToken("refreshToken", data.refreshToken);
      }
    }
    setToken("userData", JSON.stringify(data.user));
    return data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || "Sign up failed";
    throw new Error(errorMessage);
  }
};

const handleLogout = async (): Promise<void> => {
  try {
    await privateAxios.post("/api/users/logout");
    removeToken("token");
  } catch (error: any) {
    removeToken("token");
    const errorMessage = error.response?.data?.message || "Logout failed";
    throw new Error(errorMessage);
  }
};

const fetchCurrentUser = async (): Promise<UserResponse> => {
  try {
    const response = await privateAxios.get<{ data: UserResponse }>(
      "/api/users/me"
    );
    return response.data.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || "Fetch user failed";
    throw new Error(errorMessage);
  }
};

const handleGoogleResponse = async (
  codeResponse: any
): Promise<AuthResponse> => {
  try {
    console.log("🔵 [API] Sending Google auth request...");
    const response = await publicAxios.post<{ data: AuthResponse }>(
      "/api/users/auth/google",
      { code: codeResponse.code }
    );

    const data = response.data.data;
    console.log("🔍 [API] Google auth response:", {
      hasToken: !!data.token,
      hasRefreshToken: !!data.refreshToken,
      hasUser: !!data.user,
      tokenPreview: data.token ? `${data.token.substring(0, 20)}...` : "NONE",
    });

    // Store tokens if present
    if (data.token) {
      console.log("💾 [API] Storing token in localStorage...");
      setToken("token", data.token);
      if (data.refreshToken) {
        setToken("refreshToken", data.refreshToken);
      }
      console.log("✅ [API] Tokens stored successfully");
    } else {
      console.warn("⚠️ [API] No token in response!");
    }
    setToken("userData", JSON.stringify(data.user));
    return data;
  } catch (error: any) {
    console.error("Google auth error details:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      fullError: error,
    });
    const errorMessage =
      error.response?.data?.message || "Google authentication failed";
    throw new Error(errorMessage);
  }
};

/**
 * Get current user profile
 */
const fetchCurrentUserProfile = async () => {
  try {
    const response = await privateAxios.get("/api/users/me");
    return response.data.data;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Failed to fetch user profile";
    throw new Error(errorMessage);
  }
};

const searchUsers = async (query: string): Promise<SearchUsersResponse> => {
  try {
    const response = await privateAxios.get<{ data: SearchUsersResponse }>(
      "/api/users/search",
      {
        params: { query },
      }
    );
    return response.data.data;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || "Failed to search users";
    throw new Error(errorMessage);
  }
};

export {
  handleLogin,
  handleSignUp,
  handleLogout,
  fetchCurrentUser,
  handleGoogleResponse,
  fetchCurrentUserProfile,
  searchUsers,
};
