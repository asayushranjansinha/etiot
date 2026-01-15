/**
 * Patrol status types
 */
export type PatrolStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "cancelled";

/**
 * Patrol entity
 */
export interface Patrol {
  id: string;
  patrolman: string;
  patrolmanId: string;
  route: string;
  routeId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: PatrolStatus;
  checkpointsCompleted: number;
  totalCheckpoints: number;
  remarks?: string;
}

/**
 * Checkpoint on a route
 */
export interface Checkpoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  sequence: number;
  description?: string;
  status?: string;
  type?: string;
}

/**
 * Route entity
 */
export interface PatrolRoute {
  id: string;
  name: string;
  description: string;
  sector: string;
  distance: number; // in km
  estimatedTime: number; // in minutes
  checkpoints: Checkpoint[];
  status: "active" | "inactive";
  createdAt: string;
}

/**
 * Pagination parameters for API requests
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}
/**
 * Dashboard statistics
 */
export interface DashboardStats {
  activePatrols: number;
  pendingTasks: number;
  incidentsFound: number;
  completionRate: string;
  activeChange: string;
  pendingChange: string;
  incidentsChange: string;
  rateChange: string;
}
