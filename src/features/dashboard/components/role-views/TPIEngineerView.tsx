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
import { Users, UserPlus, ArrowRight } from "lucide-react";
import { scheduleApi } from "@/api";
import type { ScheduleAssignment } from "@/types";
import { Link } from "react-router-dom";

/**
 * TPI Engineer specific dashboard content
 * Features: Assign patrolman for regular network patrolling
 */
export function TPIEngineerDashboard() {
  const [activePatrolmen, setActivePatrolmen] = useState<ScheduleAssignment[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAssignments = async () => {
      setIsLoading(true);
      try {
        const data = await scheduleApi.getWeeklySchedule();
        // Just show current day's assignments for dashboard
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const today = days[new Date().getDay()];
        setActivePatrolmen(
          data.filter((a) => a.day === today || a.day === "Mon")
        ); // Demo Mon if today is empty
      } catch (error) {
        console.error("Dashboard: Failed to load assignments", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadAssignments();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Active Patrolmen
            </CardTitle>
            <CardDescription>
              Currently assigned for network patrolling
            </CardDescription>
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
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                  </div>
                ))
              ) : activePatrolmen.length > 0 ? (
                activePatrolmen.map((item) => (
                  <PatrolmanItem
                    key={item.id}
                    name={item.patrolmanName}
                    route={item.routeName}
                    status="On Patrol"
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-xl">
                  No active patrolmen today.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription>Common tasks and actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/assignments/patrolman">
                <span className="flex items-center">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Assign New Patrolman
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            </Button>
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/assignments/schedule">
                <span className="flex items-center">
                  <Users className="mr-2 h-4 w-4" />
                  View Weekly Schedule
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
 * Patrolman item component
 */
function PatrolmanItem({
  name,
  route,
  status,
}: {
  name: string;
  route: string;
  status: string;
}) {
  const statusColor =
    status === "On Patrol" ? "text-green-600" : "text-blue-600";

  return (
    <div className="flex items-center justify-between p-3 rounded-xl border hover:bg-muted/30 transition-colors">
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-xs text-muted-foreground">{route}</p>
      </div>
      <span
        className={`text-[10px] uppercase font-bold tracking-wider ${statusColor}`}
      >
        {status}
      </span>
    </div>
  );
}
