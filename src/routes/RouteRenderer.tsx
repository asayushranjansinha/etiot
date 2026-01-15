import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { routesConfig, ROUTES } from "@/config";
import { ProtectedRoute, RoleBasedRoute, PublicRoute } from "./guards";
import { AppLayout } from "@/app/layouts/AppLayout";
import { AuthLayout } from "@/app/layouts/AuthLayout";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

/**
 * Wraps page component with appropriate layout
 */
function withLayout(
  Component: React.ComponentType,
  layout: "app" | "auth" | "none" = "none"
) {
  const WrappedComponent = () => {
    const pageContent = (
      <Suspense fallback={<LoadingSpinner />}>
        <Component />
      </Suspense>
    );

    switch (layout) {
      case "app":
        return <AppLayout>{pageContent}</AppLayout>;
      case "auth":
        return <AuthLayout>{pageContent}</AuthLayout>;
      default:
        return pageContent;
    }
  };

  return <WrappedComponent />;
}

/**
 * Dynamic route renderer based on route configuration
 */
export function RouteRenderer() {
  return (
    <Routes>
      {routesConfig.map((route) => {
        let element = withLayout(route.element, route.layout);

        // Wrap with appropriate guard based on access level
        switch (route.access) {
          case "public":
            // Only wrap login with PublicRoute (redirects authenticated users)
            if (route.path === ROUTES.LOGIN) {
              element = <PublicRoute>{element}</PublicRoute>;
            }
            break;
          case "authenticated":
            element = <ProtectedRoute>{element}</ProtectedRoute>;
            break;
          case "role-based":
            element = (
              <RoleBasedRoute allowedRoles={route.roles ?? []}>
                {element}
              </RoleBasedRoute>
            );
            break;
        }

        return <Route key={route.path} path={route.path} element={element} />;
      })}

      {/* Default redirect */}
      <Route path="/" element={<Navigate to={ROUTES.LOGIN} replace />} />

      {/* Catch all - redirect to 404 */}
      <Route path="*" element={<Navigate to={ROUTES.NOT_FOUND} replace />} />
    </Routes>
  );
}
