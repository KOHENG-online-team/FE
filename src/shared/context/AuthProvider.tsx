import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  useQuery,
  useQueryClient,
  type Query,
} from "@tanstack/react-query";
import * as authApi from "../api/auth";
import { ApiError } from "../api/client";
import { getMe } from "../api/users";
import { getAccessToken } from "../api/token";
import { userKeys } from "../api/queryKeys";
import type { PublicUser } from "../api/types";
import { logoutSocialLogin } from "../lib/socialLogin";
import { setAnalyticsUserId } from "../lib/analytics";
import { AuthContext } from "../hooks/useAuth";

const isMeQuery = (query: Query) =>
  query.queryKey[0] === userKeys.me[0] && query.queryKey[1] === userKeys.me[1];

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  // 토큰이 있을 때만 내 정보를 조회
  const [hasToken, setHasToken] = useState(() => Boolean(getAccessToken()));

  const meQuery = useQuery({
    queryKey: userKeys.me,
    queryFn: async () => {
      try {
        return await getMe();
      } catch (error) {
        // 401(토큰 만료·무효)일 때만 로그아웃. 네트워크 오류는 로그인을 유지하고 재연결 시 다시 조회
        if (error instanceof ApiError && error.status === 401) {
          setHasToken(false);
        }
        throw error;
      }
    },
    enabled: hasToken,
  });

  const isAuthenticated = hasToken;
  const user = isAuthenticated ? (meQuery.data ?? null) : null;
  // 내 정보를 받기 전에는 화면을 띄우지 않음 (user가 필요한 화면이 빈 값으로 동작하지 않게)
  const isLoading = isAuthenticated && !user && !meQuery.isError;
  const isConnectionError = isAuthenticated && !user && meQuery.isError;

  // 로그인/로그아웃/계정 전환을 모두 user 변화로 감지해서 GA 사용자 id를 맞춤
  const userId = user?.id ?? null;
  useEffect(() => {
    if (isLoading) return;
    setAnalyticsUserId(userId);
  }, [userId, isLoading]);

  const applyAuthResult = useCallback(
    (authUser: PublicUser) => {
      // 세션이 401로 끝난 경우에도 이전 계정 데이터가 보이지 않도록 내 정보 외 캐시 삭제
      queryClient.removeQueries({ predicate: (query) => !isMeQuery(query) });
      // 로그인 응답의 user를 내 정보 캐시에 바로 넣어 다시 조회하지 않음
      queryClient.setQueryData(userKeys.me, authUser);
      setHasToken(true);
    },
    [queryClient],
  );

  const login = useCallback<typeof authApi.login>(
    async (email, password) => {
      const result = await authApi.login(email, password);
      applyAuthResult(result.user);
      return result;
    },
    [applyAuthResult],
  );

  const signup = useCallback<typeof authApi.signup>(
    async (input) => {
      const result = await authApi.signup(input);
      applyAuthResult(result.user);
      return result;
    },
    [applyAuthResult],
  );

  const loginWithGoogle = useCallback<typeof authApi.loginWithGoogle>(
    async (input) => {
      const result = await authApi.loginWithGoogle(input);
      applyAuthResult(result.user);
      return result;
    },
    [applyAuthResult],
  );

  const loginWithApple = useCallback<typeof authApi.loginWithApple>(
    async (input) => {
      const result = await authApi.loginWithApple(input);
      applyAuthResult(result.user);
      return result;
    },
    [applyAuthResult],
  );

  const logout = useCallback(() => {
    authApi.logout();
    setHasToken(false);
    // 다른 계정으로 로그인했을 때 이전 계정 데이터가 보이지 않도록 캐시 전체 삭제
    queryClient.clear();
    // 네이티브 세션 정리는 화면 이동을 막지 않도록 기다리지 않음
    void logoutSocialLogin();
  }, [queryClient]);

  const refreshUser = useCallback(async () => {
    await queryClient.refetchQueries({ queryKey: userKeys.me });
  }, [queryClient]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        isConnectionError,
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
