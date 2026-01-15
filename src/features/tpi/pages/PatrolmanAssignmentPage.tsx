import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Users, Search } from "lucide-react";

/**
 * Patrolman Assignment page for TPI Engineers
 */
function PatrolmanAssignmentPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Patrolman Assignment"
        description="Assign patrolmen for regular network patrolling"
      >
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          New Assignment
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Available Patrolmen
            </CardTitle>
            <CardDescription>
              Select patrolmen to assign to routes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search patrolmen..."
                  className="flex-1 bg-transparent border-b border-input px-2 py-1 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <PatrolmanCard
                  name="Vijay Patel"
                  status="Available"
                  experience="5 years"
                />
                <PatrolmanCard
                  name="Ravi Kumar"
                  status="On Duty"
                  experience="3 years"
                />
                <PatrolmanCard
                  name="Suresh Singh"
                  status="Available"
                  experience="7 years"
                />
                <PatrolmanCard
                  name="Anil Sharma"
                  status="Off Duty"
                  experience="2 years"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Routes</CardTitle>
            <CardDescription>Active patrol routes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <RouteItem name="Sector A-1" status="Needs Assignment" />
              <RouteItem name="Sector B-2" status="Assigned" />
              <RouteItem name="Sector C-3" status="Needs Assignment" />
              <RouteItem name="Sector D-4" status="Assigned" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PatrolmanCard({
  name,
  status,
  experience,
}: {
  name: string;
  status: string;
  experience: string;
}) {
  const statusColor =
    status === "Available"
      ? "text-green-600"
      : status === "On Duty"
      ? "text-blue-600"
      : "text-gray-500";

  return (
    <div className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-medium">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">{experience}</p>
        </div>
      </div>
      <span className={`text-sm font-medium ${statusColor}`}>{status}</span>
    </div>
  );
}

function RouteItem({ name, status }: { name: string; status: string }) {
  const needsAssignment = status === "Needs Assignment";

  return (
    <div
      className={`p-3 rounded-lg border ${
        needsAssignment ? "border-amber-200 bg-amber-50" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium">{name}</span>
        <span
          className={`text-xs ${
            needsAssignment ? "text-amber-600" : "text-green-600"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}

export default PatrolmanAssignmentPage;
