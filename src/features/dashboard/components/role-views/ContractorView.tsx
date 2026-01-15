import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, FileText, Plus, ArrowRight } from "lucide-react";
import { incidentsApi } from "@/api";
import type { Incident } from "@/types";
import { Link } from "react-router-dom";

/**
 * Contractor specific dashboard content
 * Features: View and assign patrolman for incident reporting
 */
export function ContractorDashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadIncidents = async () => {
      setIsLoading(true);
      try {
        const data = await incidentsApi.getIncidents();
        setIncidents(data.slice(0, 3)); // show top 3
      } catch (error) {
        console.error("Dashboard: Failed to load incidents", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadIncidents();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Recent Incidents
            </CardTitle>
            <CardDescription>Incidents requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl border"
                  >
                    <div className="space-y-2 w-full">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))
              ) : incidents.length > 0 ? (
                incidents.map((incident) => (
                  <IncidentItem
                    key={incident.id}
                    id={incident.id}
                    location={incident.location}
                    severity={incident.severity}
                    assignee={incident.assignee || "Unassigned"}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-xl">
                  No active incidents.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription>Report and manage incidents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/incidents/new">
                <span className="flex items-center">
                  <Plus className="mr-2 h-4 w-4" />
                  Report New Incident
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            </Button>
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/incidents/list">
                <span className="flex items-center">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  View All Incidents
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/**
 * Incident item component
 */
function IncidentItem({
  id,
  location,
  severity,
  assignee,
}: {
  id: string;
  location: string;
  severity: string;
  assignee: string;
}) {
  const severityColor =
    {
      High: "bg-red-100 text-red-700",
      Medium: "bg-amber-100 text-amber-700",
      Low: "bg-green-100 text-green-700",
    }[severity] ?? "bg-gray-100 text-gray-700";

  return (
    <div className="flex items-center justify-between p-3 rounded-xl border hover:bg-muted/30 transition-colors">
      <div>
        <div className="flex items-center gap-2">
          <p className="font-bold text-sm tracking-tight">{id}</p>
          <span
            className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${severityColor}`}
          >
            {severity}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{location}</p>
        <p className="text-[10px] text-muted-foreground italic mt-1 font-medium underline-offset-2">
          Assigned: {assignee}
        </p>
      </div>
      <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full">
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
