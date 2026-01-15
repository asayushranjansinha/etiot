import type { ComponentType, LazyExoticComponent } from "react";
import type { UserRole } from "./auth.types";

/**
 * Route access levels
 */
export type RouteAccess = "public" | "authenticated" | "role-based";

/**
 * Layout types for different page contexts
 */
export type LayoutType = "app" | "auth" | "none";

/**
 * Route configuration definition
 */
export interface RouteConfig {
  /** Unique route path */
  path: string;
  /** React component to render (can be lazy loaded) */
  element: ComponentType | LazyExoticComponent<ComponentType>;
  /** Access level for this route */
  access: RouteAccess;
  /** Required roles (only for role-based access) */
  roles?: UserRole[];
  /** Layout to use for this route */
  layout?: LayoutType;
  /** Page title for document title */
  title?: string;
  /** Redirect path if access denied */
  redirectTo?: string;
}

/**
 * Navigation item for sidebar/menu
 */
export interface NavItem {
  /** Display label */
  label: string;
  /** Route path */
  path: string;
  /** Icon component or icon name */
  icon?: string;
  /** Required roles to see this item */
  roles?: UserRole[];
  /** Nested navigation items */
  children?: NavItem[];
}
