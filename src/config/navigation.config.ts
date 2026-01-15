import type { UserRole } from "@/types";

/**
 * Navigation item for sidebar
 */
export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  roles?: UserRole[];
  children?: NavItem[];
}

/**
 * Navigation configuration for sidebar
 * Supports nested items via children array
 */
export const navigationConfig: NavItem[] = [
  // Dashboard - all roles
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: "LayoutDashboard",
  },

  // TPI Engineer - nested routes
  {
    label: "Assignments",
    path: "/assignments",
    icon: "Users",
    roles: ["TPI_Engineer"],
    children: [
      {
        label: "Assignment List",
        path: "/assignments/list",
        icon: "List",
      },
      {
        label: "Assign Patrolman",
        path: "/assignments/patrolman",
        icon: "UserPlus",
      },
      {
        label: "Schedule View",
        path: "/assignments/schedule",
        icon: "Calendar",
      },
    ],
  },

  // Contractor - nested routes
  {
    label: "Incidents",
    path: "/incidents",
    icon: "AlertTriangle",
    roles: ["Contractor"],
    children: [
      {
        label: "Incident List",
        path: "/incidents/list",
        icon: "List",
      },
      {
        label: "Report New",
        path: "/incidents/new",
        icon: "Plus",
      },
    ],
  },

  // BPCL Engineer - nested routes
  {
    label: "Patrols",
    path: "/patrols",
    icon: "ClipboardCheck",
    roles: ["BPCL_Engineer"],
    children: [
      {
        label: "Patrol List",
        path: "/patrols/list",
        icon: "List",
      },
      {
        label: "Route Management",
        path: "/patrols/routes",
        icon: "Map",
      },
    ],
  },

  // Patrolman - nested routes
  {
    label: "My Tasks",
    path: "/tasks",
    icon: "CheckSquare",
    roles: ["Patrolman"],
    children: [
      {
        label: "Active Assignments",
        path: "/tasks/active",
        icon: "Clock",
      },
      {
        label: "Completed",
        path: "/tasks/completed",
        icon: "CheckCircle",
      },
    ],
  },
];

/**
 * Filter navigation items based on user role
 */
export const getFilteredNavigation = (
  userRole: UserRole | undefined
): NavItem[] => {
  if (!userRole) return [];

  return navigationConfig.filter((item) => {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    return item.roles.includes(userRole);
  });
};
