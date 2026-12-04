import { Navigate, Outlet } from "react-router-dom";
import ConnectionError from "../shared/components/ConnectionError";
import { useAuth } from "../shared/hooks/useAuth";
import { ROUTES } from "../shared/lib/routes";

// 학교 인증 상태는 보지 않음 (미인증도 열람 가능)
function RequireAuth() {
  const { isAuthenticated, isLoading, isConnectionError, refreshUser } =
    useAuth();
  if (isLoading) return null;
  if (isConnectionError) return <ConnectionError onRetry={refreshUser} />;
  if (!isAuthenticated) return <Navigate to={ROUTES.onboarding(1)} replace />;
  return <Outlet />;
}

export default RequireAuth;
