import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/hooks";
import { ROUTES } from "@/config";

interface PublicRouteProps {
  children: React.ReactNode;
}

/**
 * Route wrapper for public routes
 * Redirects authenticated users to dashboard
 */
export function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);

  // Show nothing while checking auth status
  if (isLoading) {
    return null;
  }

  // Redirect authenticated users to dashboard
  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <>{children}</>;
}
