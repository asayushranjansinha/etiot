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
/**
 * Anomaly details for route reports
 */
export interface Anomaly {
  id: string;
  title: string;
  type: string;
  location: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  description: string;
  date: string;
}
