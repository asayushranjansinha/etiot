import { useEffect } from "react";
import { RouteRenderer } from "@/routes";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { checkAuthSession } from "@/store/slices/auth.slice";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

/**
 * Main App component
 * Handles initial auth check and route rendering
 */
export function App() {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Check for existing auth session on app load
    dispatch(checkAuthSession());
  }, [dispatch]);

  // Show loading while checking auth session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return <RouteRenderer />;
}
