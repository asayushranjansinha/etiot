import { MOCK_PATROL_TASKS } from "./mock.data";
import type { Patrol } from "@/types";

/**
 * Local mutable state for tasks
 */
let mockTasksLocal = [...MOCK_PATROL_TASKS];

/**
 * Tasks API service (Mock)
 */
export const tasksApi = {
  /**
   * Get active assignments for a patrolman
   */
  getActiveTasks: async (patrolmanId: string): Promise<Patrol[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockTasksLocal.filter(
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
    return mockTasksLocal.filter(
      (task) => task.patrolmanId === patrolmanId && task.status === "completed"
    );
  },

  /**
   * Update task status
   */
  updateTaskStatus: async (
    taskId: string,
    status: Patrol["status"]
  ): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const taskIndex = mockTasksLocal.findIndex((t) => t.id === taskId);
    if (taskIndex !== -1) {
      mockTasksLocal[taskIndex] = { ...mockTasksLocal[taskIndex], status };
    }
  },

  /**
   * Update checkpoint status for a specific task
   */
  updateCheckpointStatus: async (
    taskId: string,
    _checkpointId: string,
    status: "completed" | "skipped"
  ): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const taskIndex = mockTasksLocal.findIndex((t) => t.id === taskId);
    if (taskIndex !== -1) {
      const task = mockTasksLocal[taskIndex];
      // In a real app we'd search in a separate table/relation
      // For mock, we just increment checkpointsCompleted
      if (status === "completed") {
        mockTasksLocal[taskIndex] = {
          ...task,
          checkpointsCompleted: Math.min(
            task.checkpointsCompleted + 1,
            task.totalCheckpoints
          ),
        };
      }
    }
  },
};
