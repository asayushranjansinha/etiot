import { useState, useEffect } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { incidentsApi } from "@/api";
import type { Incident } from "@/types";

/**
 * Incident List page for Contractors
 */
function IncidentListPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIncidents = async () => {
      setIsLoading(true);
      try {
        const data = await incidentsApi.getIncidents();
        setIncidents(data);
      } catch (error) {
        console.error("Failed to fetch incidents:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Incident List"
        description="View and manage all reported incidents"
      />

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search incidents..." className="pl-10" />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Incidents</CardTitle>
          <CardDescription>
            {isLoading
              ? "Retrieving incidents..."
              : `Showing ${incidents.length} incidents`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4 w-full">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-1/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                </div>
              ))
            ) : incidents.length > 0 ? (
              incidents.map((incident) => (
                <IncidentRow key={incident.id} {...incident} />
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                No incidents reported.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function IncidentRow({
  id,
  title,
  location,
  severity,
  status,
  date,
}: Incident) {
  const severityColors = {
    High: "text-red-600 bg-red-100",
    Medium: "text-amber-600 bg-amber-100",
    Low: "text-green-600 bg-green-100",
  };
  const statusColors = {
    Open: "text-amber-600",
    "In Progress": "text-blue-600",
    Resolved: "text-green-600",
  };

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4">
        <AlertTriangle
          className={`h-5 w-5 ${
            severity === "High"
              ? "text-red-500"
              : severity === "Medium"
              ? "text-amber-500"
              : "text-green-500"
          }`}
        />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{id}</span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${severityColors[severity]}`}
            >
              {severity}
            </span>
          </div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">
            {location} • {date}
          </p>
        </div>
      </div>
      <span className={`text-sm font-bold ${statusColors[status]}`}>
        {status}
      </span>
    </div>
  );
}

export default IncidentListPage;
