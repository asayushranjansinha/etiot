import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckSquare, MapPin, Clock, Camera, FileText } from "lucide-react";

/**
 * My Assignments page for Patrolman
 */
function MyAssignmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Assignments"
        description="View and manage your patrol tasks"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Sector A-1 Pipeline
                  </CardTitle>
                  <CardDescription>
                    Regular Patrol • In Progress
                  </CardDescription>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                  Current
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  10:00 AM - 02:00 PM
                </span>
                <span>Assigned by: Rajesh Kumar (TPI)</span>
              </div>

              <div className="flex items-center gap-2">
                <Button size="sm">
                  <CheckSquare className="mr-2 h-4 w-4" />
                  Complete Patrol
                </Button>
                <Button size="sm" variant="outline">
                  <Camera className="mr-2 h-4 w-4" />
                  Add Photo
                </Button>
                <Button size="sm" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Submit Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <AssignmentCard
            route="Junction Point B7"
            type="Incident Investigation"
            time="03:00 PM - 05:00 PM"
            assignedBy="Amit Sharma (Contractor)"
            priority="High"
          />

          <AssignmentCard
            route="Control Station C2"
            type="Regular Patrol"
            time="06:00 PM - 08:00 PM"
            assignedBy="Rajesh Kumar (TPI)"
            priority="Normal"
          />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Tasks</span>
                <span className="font-medium">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Completed</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">In Progress</span>
                <span className="font-medium">1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Scheduled</span>
                <span className="font-medium">2</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Report</CardTitle>
              <CardDescription>Report an issue during patrol</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                <MapPin className="mr-2 h-4 w-4" />
                Report Issue at Current Location
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function AssignmentCard({
  route,
  type,
  time,
  assignedBy,
  priority,
}: {
  route: string;
  type: string;
  time: string;
  assignedBy: string;
  priority: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {route}
            </CardTitle>
            <CardDescription>{type}</CardDescription>
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              priority === "High"
                ? "bg-red-100 text-red-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {priority}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {time}
          </span>
          <span>Assigned by: {assignedBy}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default MyAssignmentsPage;
