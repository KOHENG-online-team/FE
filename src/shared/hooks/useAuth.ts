import { createContext, useContext } from "react";
import type * as authApi from "../api/auth";
import type { PublicUser } from "../api/types";

interface AuthContextValue {
  user: PublicUser | null;
  isAuthenticated: boolean;
  /** 로그인 상태에서 내 정보를 받아오는 동안 true */
  isLoading: boolean;
  /** 로그인 상태인데 네트워크 오류로 내 정보를 받지 못함 (재연결 시 자동으로 다시 조회) */
  isConnectionError: boolean;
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
