import { MOCK_SCHEDULE } from "./mock.data";
import type { ScheduleAssignment } from "@/types";

/**
 * Schedule API service (Mock)
 */
export const scheduleApi = {
  /**
   * Get weekly schedule assignments
   */
  getWeeklySchedule: async (
    _weekIdentifier?: string
  ): Promise<ScheduleAssignment[]> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return MOCK_SCHEDULE;
  },

  /**
   * Create or update schedule assignment
   */
  saveAssignment: async (
    assignment: Partial<ScheduleAssignment>
  ): Promise<ScheduleAssignment> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      id: assignment.id || `SCH-${Math.random().toString(36).substr(2, 9)}`,
      ...assignment,
    } as ScheduleAssignment;
  },
};
