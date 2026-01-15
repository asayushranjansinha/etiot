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
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { scheduleApi } from "@/api";
import type { ScheduleAssignment } from "@/types";

/**
 * Schedule View page for TPI Engineers
 */
function ScheduleViewPage() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const currentWeek = "January 13 - 19, 2025";

  const [assignments, setAssignments] = useState<ScheduleAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSchedule = async () => {
      setIsLoading(true);
      try {
        const data = await scheduleApi.getWeeklySchedule();
        setAssignments(data);
      } catch (error) {
        console.error("Failed to fetch schedule:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  const getAssignmentsForDay = (day: string) => {
    return assignments.filter((a) => a.day === day);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Schedule View"
        description="View and manage patrol schedules"
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2">{currentWeek}</span>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Weekly Schedule
          </CardTitle>
          <CardDescription>
            Patrolman assignments for the current week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <div key={day} className="text-center">
                <div className="font-medium text-sm py-2 bg-muted rounded-t-lg">
                  {day}
                </div>
                <div className="border border-t-0 rounded-b-lg p-2 min-h-[220px] space-y-2">
                  {isLoading ? (
                    <div className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                    </div>
                  ) : getAssignmentsForDay(day).length > 0 ? (
                    getAssignmentsForDay(day).map((item) => (
                      <ScheduleBlock
                        key={item.id}
                        name={item.patrolmanName}
                        route={item.routeName}
                        time={item.time}
                      />
                    ))
                  ) : (
                    <div className="flex items-center justify-center h-[180px] text-[10px] text-muted-foreground italic">
                      No assignments
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ScheduleBlock({
  name,
  route,
  time,
}: {
  name: string;
  route: string;
  time: string;
}) {
  return (
    <div className="p-2 bg-primary/10 rounded text-xs text-left">
      <p className="font-medium truncate">{name}</p>
      <p className="text-muted-foreground truncate">
        {route} • {time}
      </p>
    </div>
  );
}

export default ScheduleViewPage;
