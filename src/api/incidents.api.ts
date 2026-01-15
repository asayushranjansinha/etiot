import { MOCK_INCIDENTS } from "./mock.data";
import type { Incident } from "@/types";

/**
 * Incident API service (Mock)
 */
export const incidentsApi = {
  /**
   * Get all incidents
   */
  getIncidents: async (): Promise<Incident[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_INCIDENTS;
  },

  /**
   * Get incident by ID
   */
  getIncidentById: async (id: string): Promise<Incident | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_INCIDENTS.find((inc) => inc.id === id);
  },

  /**
   * Create new incident
   */
  createIncident: async (incident: Partial<Incident>): Promise<Incident> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newIncident: Incident = {
      id: `INC-${Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0")}`,
      title: incident.title || "Untitled incident",
      location: incident.location || "Unknown",
      severity: incident.severity || "Medium",
      status: "Open",
      date: new Date().toISOString().split("T")[0],
      ...incident,
    };
    // In a real app, we'd push to the array or DB
    return newIncident;
  },
};
