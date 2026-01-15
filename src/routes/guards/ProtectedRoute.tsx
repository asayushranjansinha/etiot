import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/hooks";
import { ROUTES } from "@/config";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Route guard for authenticated routes
 * Redirects to login if user is not authenticated
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const location = useLocation();

  // Show nothing while checking auth status
  if (isLoading) {
    return null;
  }

  if (!isAuthenticated) {
    // Redirect to login with return URL
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
