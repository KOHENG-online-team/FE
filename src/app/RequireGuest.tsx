import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import { ROUTES } from "../shared/lib/routes";

/** 비로그인 전용 화면 가드. 로그인 후 뒤로가기로 온보딩에 돌아오면 홈으로 보냄 */
function RequireGuest() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to={ROUTES.home} replace />;
  return <Outlet />;
}

export default RequireGuest;
