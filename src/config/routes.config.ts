import { lazy } from "react";
import type { RouteConfig } from "@/types";
import { ROUTES } from "./constants";

// Lazy load pages for code splitting
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const DashboardPage = lazy(
  () => import("@/features/dashboard/pages/DashboardPage")
);
const NotFoundPage = lazy(() => import("@/features/common/pages/NotFoundPage"));
const UnauthorizedPage = lazy(
  () => import("@/features/common/pages/UnauthorizedPage")
);

// TPI Engineer pages
const PatrolmanAssignmentPage = lazy(
  () => import("@/features/tpi/pages/PatrolmanAssignmentPage")
);
const AssignmentListPage = lazy(
  () => import("@/features/tpi/pages/AssignmentListPage")
);
const ScheduleViewPage = lazy(
  () => import("@/features/tpi/pages/ScheduleViewPage")
);

// Contractor pages
const IncidentListPage = lazy(
  () => import("@/features/contractor/pages/IncidentListPage")
);
const IncidentNewPage = lazy(
  () => import("@/features/contractor/pages/IncidentNewPage")
);

// BPCL Engineer pages
const PatrolsListPage = lazy(
  () => import("@/features/bpcl/pages/PatrolsListPage")
);
const RouteManagementPage = lazy(
  () => import("@/features/bpcl/pages/RouteManagementPage")
);
const RouteDetailsPage = lazy(
  () => import("@/features/bpcl/pages/RouteDetailsPage")
);

// Patrolman pages
const ActiveAssignmentsPage = lazy(
  () => import("@/features/patrolman/pages/ActiveAssignmentsPage")
);
const CompletedTasksPage = lazy(
  () => import("@/features/patrolman/pages/CompletedTasksPage")
);

/**
 * Route configuration array
 * Add new routes here with appropriate access levels
 */
export const routesConfig: RouteConfig[] = [
  // Public routes
  {
    path: ROUTES.LOGIN,
    element: LoginPage,
    access: "public",
    layout: "auth",
    title: "Login",
  },
  {
    path: ROUTES.NOT_FOUND,
    element: NotFoundPage,
    access: "public",
    layout: "none",
    title: "Page Not Found",
  },
  {
    path: ROUTES.UNAUTHORIZED,
    element: UnauthorizedPage,
    access: "public",
    layout: "none",
    title: "Unauthorized",
  },

  // Dashboard - all authenticated users
  {
    path: ROUTES.DASHBOARD,
    element: DashboardPage,
    access: "authenticated",
    layout: "app",
    title: "Dashboard",
  },

  // ========== TPI Engineer Routes ==========
  {
    path: "/assignments/list",
    element: AssignmentListPage,
    access: "role-based",
    roles: ["TPI_Engineer"],
    layout: "app",
    title: "Patrol Assignments",
  },
  {
    path: "/assignments/patrolman/:routeId?",
    element: PatrolmanAssignmentPage,
    access: "role-based",
    roles: ["TPI_Engineer"],
    layout: "app",
    title: "Assign Patrolman",
  },
  {
    path: "/assignments/schedule",
    element: ScheduleViewPage,
    access: "role-based",
    roles: ["TPI_Engineer"],
    layout: "app",
    title: "Schedule View",
  },

  // ========== Contractor Routes ==========
  {
    path: "/incidents/list",
    element: IncidentListPage,
    access: "role-based",
    roles: ["Contractor"],
    layout: "app",
    title: "Incident List",
  },
  {
    path: "/incidents/new",
    element: IncidentNewPage,
    access: "role-based",
    roles: ["Contractor"],
    layout: "app",
    title: "Report Incident",
  },

  // ========== BPCL Engineer Routes ==========
  {
    path: "/patrols/list",
    element: PatrolsListPage,
    access: "role-based",
    roles: ["BPCL_Engineer"],
    layout: "app",
    title: "Patrol List",
  },
  {
    path: "/patrols/routes",
    element: RouteManagementPage,
    access: "role-based",
    roles: ["BPCL_Engineer"],
    layout: "app",
    title: "Route Management",
  },
  {
    path: "/patrols/routes/:routeId",
    element: RouteDetailsPage,
    access: "role-based",
    roles: ["BPCL_Engineer"],
    layout: "app",
    title: "Route Details",
  },

  // ========== Patrolman Routes ==========
  {
    path: "/tasks/active",
    element: ActiveAssignmentsPage,
    access: "role-based",
    roles: ["Patrolman"],
    layout: "app",
    title: "Active Assignments",
  },
  {
    path: "/tasks/completed",
    element: CompletedTasksPage,
    access: "role-based",
    roles: ["Patrolman"],
    layout: "app",
    title: "Completed Tasks",
  },
];

/**
 * Get default redirect path based on auth status
 */
export const getDefaultPath = (isAuthenticated: boolean): string => {
  return isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN;
};
