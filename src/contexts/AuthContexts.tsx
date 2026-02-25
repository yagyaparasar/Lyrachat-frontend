import React, { createContext, useContext, useState } from "react";
import { setToken, getToken, removeToken } from "../utils/auth";

interface AuthContextType {
  user: any;
  token: string | null;
  login: (userData: any, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<any>(null);
  const [token, setAuthToken] = useState<string | null>(getToken("token"));

  const login = (userData: any, token: string) => {
    setUser(userData);
    setAuthToken(token);
    setToken("token", token);
  };

  const logout = () => {
    setUser(null);
    setAuthToken(null);
    removeToken("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;
