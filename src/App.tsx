import { useState, useEffect } from "react";
// import { socket } from "./socket/client.js";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import Router from "./routes/index.routes.js";

interface User {
  email: string;
  name: string;
}

type AuthView = "landing" | "login" | "signup";

//routes setup

export default function App() {

  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AuthView>("landing");

  //Set document title

  useEffect(() => {
    // Update document title based on current view
    if (user) {
      document.title = "LyraChat";
    } else if (currentView === "login") {
      document.title = "Sign In - LyraChat";
    } else if (currentView === "signup") {
      document.title = "Sign Up - LyraChat";
    } else {
      document.title = "LyraChat - Beautiful Conversations";
    }
  }, [user, currentView]);

  //routes setup
  const router = Router;

  // Render components based on state
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
