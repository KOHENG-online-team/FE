import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import * as authApi from "../api/auth";
import { getMe } from "../api/users";
import { getAccessToken } from "../api/token";
import type { PublicUser } from "../api/types";
import { logoutSocialLogin } from "../lib/socialLogin";
import { setAnalyticsUserId } from "../lib/analytics";
import { AuthContext } from "../hooks/useAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(getAccessToken()));

  useEffect(() => {
    if (!getAccessToken()) return;

    let cancelled = false;

    getMe()
      .then((me) => {
        if (!cancelled) setUser(me);
      })
      // TODO: 오프라인 등 네트워크 오류도 로그아웃으로 처리돼 인증 가드가 온보딩으로 보냄. 401일 때만 로그아웃하도록 별도 PR에서 수정
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // 로그인/로그아웃/계정 전환을 모두 user 변화로 감지해서 GA 사용자 id를 맞춤
  const userId = user?.id ?? null;
  useEffect(() => {
    if (isLoading) return;
    setAnalyticsUserId(userId);
  }, [userId, isLoading]);

  const login = useCallback<typeof authApi.login>(async (email, password) => {
    const result = await authApi.login(email, password);
    setUser(result.user);
    return result;
  }, []);

  const signup = useCallback<typeof authApi.signup>(async (input) => {
    const result = await authApi.signup(input);
    setUser(result.user);
    return result;
  }, []);

  const loginWithGoogle = useCallback<typeof authApi.loginWithGoogle>(
    async (input) => {
      const result = await authApi.loginWithGoogle(input);
      setUser(result.user);
      return result;
    },
    [],
  );

  const loginWithApple = useCallback<typeof authApi.loginWithApple>(
    async (input) => {
      const result = await authApi.loginWithApple(input);
      setUser(result.user);
      return result;
    },
    [],
  );

  const logout = useCallback(() => {
    authApi.logout();
    setUser(null);
    // 네이티브 세션 정리는 화면 이동을 막지 않도록 기다리지 않음
    void logoutSocialLogin();
  }, []);

  const refreshUser = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      return;
    }
    setUser(await getMe());
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        loginWithApple,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
