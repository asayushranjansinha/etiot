/**
 * Weekly schedule assignment
 */
export interface ScheduleAssignment {
  id: string;
  patrolmanId: string;
  patrolmanName: string;
  routeId: string;
  routeName: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  time: string;
}

/**
 * Weekly schedule data
 */
export interface WeeklySchedule {
  weekIdentifier: string;
  assignments: ScheduleAssignment[];
}
