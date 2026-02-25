import {
  BrowserRouter,
  createBrowserRouter,
  useLocation,
} from "react-router-dom";
import { GetStartedPage } from "../components/GetStartedPage";
import { LoginPage } from "../components/LoginPage";
import { SignUpPage } from "../components/SignUpPage";
import { ChatApp } from "../components/ChatApp";
import { Error } from "../components/Error";
import { OfflineIndicator } from "../components/OfflineIndicator";
import { useAppNavigation } from "../utils/navigation";
import { useState, useEffect } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { initializeSocket, disconnectSocket } from "../socket/client";

export const AppRouter = ({ children }: { children: React.ReactNode }) => {
  return <BrowserRouter>{children}</BrowserRouter>;
};

// Root Layout with GoogleOAuthProvider
function RootLayout({ children }: { children: React.ReactNode }) {
  const clientId = import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID;

  if (!clientId) {
    console.warn(
      "⚠️ Google OAuth Client ID not found in environment variables"
    );
    return <>{children}</>;
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>{children}</GoogleOAuthProvider>
  );
}

// Wrapper components that use the navigation hook
function GetStartedPageWrapper() {
  const [isReady, setIsReady] = useState(false);
  const navigation = useAppNavigation();

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) return null;

  return <GetStartedPage onGetStarted={navigation.onGetStarted} />;
}

function LoginPageWrapper() {
  const [isReady, setIsReady] = useState(false);
  const navigation = useAppNavigation();

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) return null;

  return (
    <LoginPage
      onLogin={navigation.onLogin}
      onSwitchToSignUp={navigation.onSwitchToSignUp}
    />
  );
}

function SignUpPageWrapper() {
  const [isReady, setIsReady] = useState(false);
  const navigation = useAppNavigation();

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) return null;

  return (
    <SignUpPage
      onSignUp={navigation.onSignUp}
      onSwitchToLogin={navigation.onSwitchToLogin}
    />
  );
}

function UserWrapper() {
  const [isReady, setIsReady] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const navigation = useAppNavigation();
  const location = useLocation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Check if user data was passed via navigation state (e.g., from Google OAuth)
        const stateUser = location.state?.user;
        const skipFetch = location.state?.skipFetch;

        if (stateUser && skipFetch) {
          console.log("✅ Using user data from navigation state");
          setUserData(stateUser);
          setIsReady(true);

          // Initialize socket even when using navigation state
          const token = localStorage.getItem("token");
          console.log(
            "📦 Token from localStorage:",
            token ? `${token.substring(0, 20)}...` : "NOT FOUND"
          );
          if (token) {
            try {
              await initializeSocket(token);
              console.log("✅ Socket initialized successfully from nav state");
            } catch (error) {
              console.error(
                "❌ Failed to initialize socket from nav state:",
                error
              );
            }
          } else {
            console.warn("⚠️ No access token found in localStorage");
          }
          return;
        }

        // Try to fetch from API first
        const user = await navigation.onUserLogin();
        setUserData(user);
        setIsReady(true);

        // Initialize socket with token
        const token = localStorage.getItem("token");
        console.log(
          "📦 Token from localStorage:",
          token ? `${token.substring(0, 20)}...` : "NOT FOUND"
        );
        if (token) {
          try {
            await initializeSocket(token);
            console.log("✅ Socket initialized successfully");
          } catch (error) {
            console.error("❌ Failed to initialize socket:", error);
          }
        } else {
          console.warn("⚠️ No access token found in localStorage");
        }
      } catch (err: any) {
        console.error("Failed to fetch user from API:", err);

        // Fallback to localStorage if API fails
        const cachedUser = localStorage.getItem("userData");
        if (cachedUser) {
          try {
            const parsedUser = JSON.parse(cachedUser);
            setUserData(parsedUser);
            setIsReady(true);
            console.log("✅ Using cached user data (offline mode)");

            // Initialize socket even in offline mode
            const token = localStorage.getItem("token");
            console.log(
              "📦 Token from localStorage (cached):",
              token ? `${token.substring(0, 20)}...` : "NOT FOUND"
            );
            if (token) {
              try {
                await initializeSocket(token);
                console.log("✅ Socket initialized successfully");
              } catch (error) {
                console.error("❌ Failed to initialize socket:", error);
              }
            } else {
              console.warn(
                "⚠️ No access token found in localStorage (cached mode)"
              );
            }
          } catch (parseError) {
            console.error("Failed to parse cached user data");
            setError("Failed to load user data");
            setIsReady(true);
          }
        } else {
          setError(err.message || "Failed to load user data");
          setIsReady(true);
        }
      }
    };
    fetchUser();

    // Cleanup: disconnect socket on unmount
    return () => {
      disconnectSocket();
    };
  }, []);

  if (!isReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading user data...</p>
        </div>
      </div>
    );
  }

  if (error && !userData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Unable to Load User
          </h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={() => (window.location.href = "/login")}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <OfflineIndicator />
      <ChatApp
        currentUserName={userData.username}
        currentUserId={userData._id}
        onLogout={navigation.onLogout}
      />
    </>
  );
}

const Router = createBrowserRouter([
  {
    path: "/",
    element: (
      <RootLayout>
        <GetStartedPageWrapper />
      </RootLayout>
    ),
  },
  {
    path: "/login",
    element: (
      <RootLayout>
        <LoginPageWrapper />
      </RootLayout>
    ),
  },
  {
    path: "/signup",
    element: (
      <RootLayout>
        <SignUpPageWrapper />
      </RootLayout>
    ),
  },
  {
    path: "/users/:id",
    element: (
      <RootLayout>
        <UserWrapper />
      </RootLayout>
    ),
  },
  {
    path: "*",
    element: <Error />,
  },
]);
export default Router;
