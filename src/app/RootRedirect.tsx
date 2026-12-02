import { Navigate } from "react-router-dom";
import { useAuth } from "../shared/context/AuthContext";
import { ROUTES } from "../shared/lib/routes";

/** 앱 시작(루트)이나 없는 경로로 들어오면 로그인 상태에 따라 홈/온보딩으로 보냄 */
function RootRedirect() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return (
    <Navigate
      to={isAuthenticated ? ROUTES.home : ROUTES.onboarding(1)}
      replace
    />
  );
}

export default RootRedirect;
