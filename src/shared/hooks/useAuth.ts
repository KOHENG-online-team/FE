import { createContext, useContext } from "react";
import type * as authApi from "../api/auth";
import type { PublicUser } from "../api/types";

interface AuthContextValue {
  user: PublicUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  /** 네트워크 오류로 내 정보를 못 받음 (재연결 시 자동으로 다시 조회) */
  isConnectionError: boolean;
  login: typeof authApi.login;
  signup: typeof authApi.signup;
  loginWithGoogle: typeof authApi.loginWithGoogle;
  loginWithApple: typeof authApi.loginWithApple;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
