import { MOCK_INCIDENTS } from "./mock.data";
import type { Incident } from "@/types";

/**
 * Local mutable state for incidents
 */
let mockIncidentsLocal = [...MOCK_INCIDENTS];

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
    return mockIncidentsLocal;
  },

  /**
   * Get recent incidents for dashboard
   */
  getRecentIncidents: async (count: number = 3): Promise<Incident[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [...mockIncidentsLocal]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, count);
  },

  /**
   * Get incident by ID
   */
  getIncidentById: async (id: string): Promise<Incident | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockIncidentsLocal.find((inc) => inc.id === id);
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

    mockIncidentsLocal = [newIncident, ...mockIncidentsLocal];
    return newIncident;
  },
};
