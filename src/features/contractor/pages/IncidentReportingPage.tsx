import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Plus, Filter } from "lucide-react";

/**
 * Incident Reporting page for Contractors
 */
function IncidentReportingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Incident Reporting"
        description="View and manage incident reports"
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Report Incident
        </Button>
      </PageHeader>

      <div className="flex items-center gap-2 mb-4">
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
        <Button variant="outline" size="sm">
          All
        </Button>
        <Button variant="outline" size="sm">
          High Priority
        </Button>
        <Button variant="outline" size="sm">
          Unassigned
        </Button>
      </div>

      <div className="grid gap-4">
        <IncidentCard
          id="INC-001"
          title="Pipeline Leak Detected"
          location="Section 4A, Junction Point"
          severity="High"
          status="In Progress"
          reported="2 hours ago"
          assignee="Vijay Patel"
        />
        <IncidentCard
          id="INC-002"
          title="Pressure Anomaly"
          location="Control Station B7"
          severity="Medium"
          status="Assigned"
          reported="5 hours ago"
          assignee="Ravi Kumar"
        />
        <IncidentCard
          id="INC-003"
          title="Equipment Malfunction"
          location="Valve Station C2"
          severity="Low"
          status="Pending"
          reported="1 day ago"
          assignee="Unassigned"
        />
      </div>
    </div>
  );
}

function IncidentCard({
  id,
  title,
  location,
  severity,
  status,
  reported,
  assignee,
}: {
  id: string;
  title: string;
  location: string;
  severity: string;
  status: string;
  reported: string;
  assignee: string;
}) {
  const severityColors = {
    High: "border-l-red-500 bg-red-50",
    Medium: "border-l-amber-500 bg-amber-50",
    Low: "border-l-green-500 bg-green-50",
  };

  return (
    <Card
      className={`border-l-4 ${
        severityColors[severity as keyof typeof severityColors] ?? ""
      }`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle
                className={`h-5 w-5 ${
                  severity === "High"
                    ? "text-red-500"
                    : severity === "Medium"
                    ? "text-amber-500"
                    : "text-green-500"
                }`}
              />
              {title}
            </CardTitle>
            <CardDescription>
              {id} • {location}
            </CardDescription>
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              status === "In Progress"
                ? "bg-blue-100 text-blue-700"
                : status === "Assigned"
                ? "bg-purple-100 text-purple-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {status}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm">
          <div className="space-x-4 text-muted-foreground">
            <span>Reported: {reported}</span>
            <span>Assigned to: {assignee}</span>
          </div>
          <Button variant="outline" size="sm">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default IncidentReportingPage;
