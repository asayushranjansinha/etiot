/**
 * Application constants
 */

// Route paths
export const ROUTES = {
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  NOT_FOUND: "/404",
  UNAUTHORIZED: "/unauthorized",
} as const;

// Storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: "bpcl_access_token",
  USER: "bpcl_user",
} as const;

// Role display names
export const ROLE_DISPLAY_NAMES: Record<string, string> = {
  TPI_Engineer: "TPI Engineer",
  Contractor: "Contractor",
  BPCL_Engineer: "BPCL Engineer",
  Patrolman: "Patrolman",
} as const;
