import { MOCK_ROUTES } from "./mock.data";
import type {
  Patrol,
  PatrolRoute,
  Checkpoint,
  PaginationParams,
  PaginatedResponse,
} from "@/types";

/**
 * Simulate network delay
 */
const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Local mutable copies for simulation purposes
 */
let mockRoutesLocal = [...MOCK_ROUTES];

/**
 * Mock data for pagination demo (larger set)
 */
const paginationDemoData: Patrol[] = Array.from({ length: 47 }, (_, i) => ({
  id: `PTR-${String(i + 1).padStart(3, "0")}`,
  patrolman: [
    "Vijay Patel",
    "Ravi Kumar",
    "Suresh Singh",
    "Anil Sharma",
    "Deepak Verma",
  ][i % 5],
  patrolmanId: `usr_pat_${String((i % 5) + 1).padStart(3, "0")}`,
  route: [
    `Sector A-${(i % 4) + 1}`,
    `Sector B-${(i % 3) + 1}`,
    `Sector C-${(i % 2) + 1}`,
  ][i % 3],
  routeId: `RTE-${String((i % 6) + 1).padStart(3, "0")}`,
  date: new Date(Date.now() - i * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0],
  startTime: `${String(8 + (i % 4)).padStart(2, "0")}:00`,
  endTime: `${String(12 + (i % 4)).padStart(2, "0")}:00`,
  status: (["pending", "in_progress", "completed", "cancelled"] as const)[
    i % 4
  ],
  checkpointsCompleted: Math.min(i % 8, 5),
  totalCheckpoints: 5,
  remarks: i % 3 === 0 ? "Routine patrol completed without issues" : undefined,
}));

/**
 * Patrols API with server-side pagination
 */
export const patrolsApi = {
  /**
   * Get paginated list of patrols
   * Simulates server-side pagination
   */
  getPatrols: async (
    params: PaginationParams
  ): Promise<PaginatedResponse<Patrol>> => {
    await delay(300); // Simulate network latency

    const { page, pageSize, sortBy = "date", sortOrder = "desc" } = params;

    const sortedData = [...paginationDemoData].sort((a, b) => {
      const aValue = a[sortBy as keyof Patrol];
      const bValue = b[sortBy as keyof Patrol];
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return 0;
    });

    const totalItems = sortedData.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (page - 1) * pageSize;
    const data = sortedData.slice(startIndex, startIndex + pageSize);

    return {
      data,
      pagination: {
        page,
        pageSize,
        totalItems,
        totalPages,
      },
    };
  },

  /**
   * Get all routes
   */
  getRoutes: async (): Promise<PatrolRoute[]> => {
    await delay(200);
    return mockRoutesLocal;
  },

  /**
   * Get route by ID with checkpoints
   */
  getRouteById: async (routeId: string): Promise<PatrolRoute | null> => {
    await delay(200);
    const route = mockRoutesLocal.find((r) => r.id === routeId);
    return route ?? null;
  },

  /**
   * Update checkpoint order for a route
   */
  updateCheckpointOrder: async (
    routeId: string,
    checkpoints: Checkpoint[]
  ): Promise<{ success: boolean }> => {
    await delay(300);
    const route = mockRoutesLocal.find((r) => r.id === routeId);
    if (route) {
      route.checkpoints = checkpoints;
    }
    return { success: true };
  },
};
