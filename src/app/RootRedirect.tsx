import { Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import { ROUTES } from "../shared/lib/routes";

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
