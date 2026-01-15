/**
 * Incident severity levels
 */
export type IncidentSeverity = "High" | "Medium" | "Low";

/**
 * Incident status types
 */
export type IncidentStatus = "Open" | "In Progress" | "Resolved";

/**
 * Incident entity
 */
export interface Incident {
  id: string;
  title: string;
  location: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  date: string;
  description?: string;
  reportedBy?: string;
  assignee?: string;
  attachments?: string[];
}
