import { MOCK_PATROL_TASKS } from "./mock.data";
import type { Patrol } from "@/types";

/**
 * Tasks API service (Mock)
 */
export const tasksApi = {
  /**
   * Get active assignments for a patrolman
   */
  getActiveTasks: async (patrolmanId: string): Promise<Patrol[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_PATROL_TASKS.filter(
      (task) =>
        task.patrolmanId === patrolmanId &&
        (task.status === "in_progress" || task.status === "pending")
    );
  },

  /**
   * Get completed tasks for a patrolman
   */
  getCompletedTasks: async (patrolmanId: string): Promise<Patrol[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_PATROL_TASKS.filter(
      (task) => task.patrolmanId === patrolmanId && task.status === "completed"
    );
  },

  /**
   * Update task status
   */
  updateTaskStatus: async (
    _taskId: string,
    _status: Patrol["status"]
  ): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Simulation only
  },
};
