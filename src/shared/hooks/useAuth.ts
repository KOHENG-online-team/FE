import { createContext, useContext } from "react";
import type * as authApi from "../api/auth";
import type { PublicUser } from "../api/types";

interface AuthContextValue {
  user: PublicUser | null;
  isAuthenticated: boolean;
  /** accessToken 유무로 최초 로그인 상태를 확인하는 동안 true */
  isLoading: boolean;
  login: typeof authApi.login;
  signup: typeof authApi.signup;
  loginWithGoogle: typeof authApi.loginWithGoogle;
  loginWithApple: typeof authApi.loginWithApple;
  logout: () => void;
  /** 프로필 수정 등 이후 /users/me를 다시 불러와 user를 갱신 */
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
