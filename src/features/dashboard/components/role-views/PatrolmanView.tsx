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
import { CheckSquare, MapPin, Clock, ArrowRight } from "lucide-react";
import { tasksApi } from "@/api";
import { useAppSelector } from "@/hooks";
import type { Patrol } from "@/types";
import { Link } from "react-router-dom";

/**
 * Patrolman specific dashboard content
 * Features: View assigned tasks and submit reports
 */
export function PatrolmanDashboard() {
  const { user } = useAppSelector((state) => state.auth);
  const [assignments, setAssignments] = useState<Patrol[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAssignments = async () => {
      if (!user) return;
      setIsLoading(true);
      try {
        const data = await tasksApi.getActiveTasks(user.id);
        setAssignments(data.slice(0, 3));
      } catch (error) {
        console.error("Dashboard: Failed to load assignments", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadAssignments();
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-primary" />
              My Assignments
            </CardTitle>
            <CardDescription>Priority patrol tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="p-3 rounded-xl border space-y-3">
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                ))
              ) : assignments.length > 0 ? (
                assignments.map((assignment) => (
                  <AssignmentItem
                    key={assignment.id}
                    route={assignment.route}
                    type={assignment.remarks || "Regular Patrol"}
                    time={`${assignment.startTime} - ${assignment.endTime}`}
                    status={assignment.status}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-xl">
                  No assignments for today.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription>Submit reports and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/tasks/active">
                <span className="flex items-center">
                  <CheckSquare className="mr-2 h-4 w-4" />
                  View Current Task
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            </Button>
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/incidents/new">
                <span className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4" />
                  Report Field Issue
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
 * Assignment item component
 */
function AssignmentItem({
  route,
  type,
  time,
  status,
}: {
  route: string;
  type: string;
  time: string;
  status: string;
}) {
  const statusColor =
    {
      in_progress: "bg-blue-100 text-blue-700",
      pending: "bg-gray-100 text-gray-700",
      completed: "bg-green-100 text-green-700",
    }[status] ?? "bg-gray-100 text-gray-700";

  return (
    <div className="p-3 rounded-xl border hover:bg-muted/30 transition-all">
      <div className="flex items-center justify-between mb-2">
        <p className="font-bold text-sm tracking-tight">{route}</p>
        <span
          className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${statusColor}`}
        >
          {status.replace("_", " ")}
        </span>
      </div>
      <p className="text-xs text-muted-foreground font-medium">{type}</p>
      <div className="flex items-center gap-1 mt-2 text-[10px] text-muted-foreground bg-muted/50 w-fit px-2 py-0.5 rounded">
        <Clock className="h-3 w-3" />
        {time}
      </div>
    </div>
  );
}
