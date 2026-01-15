import { useState, useEffect } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Clock,
  MapPin,
  FileText,
  BarChart3,
  TrendingUp,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { tasksApi } from "@/api";
import { useAppSelector } from "@/hooks";
import type { Patrol } from "@/types";

/**
 * Completed Tasks page for Patrolman
 */
function CompletedTasksPage() {
  const { user } = useAppSelector((state) => state.auth);
  const [tasks, setTasks] = useState<Patrol[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      if (!user) return;
      setIsLoading(true);
      try {
        const data = await tasksApi.getCompletedTasks(user.id);
        setTasks(data);
      } catch (error) {
        console.error("Failed to fetch completed tasks:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTasks();
  }, [user]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Completed Tasks"
        description="Your history of completed patrol assignments"
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <StatCard
          icon={<Compass className="h-5 w-5 text-green-500" />}
          label="This Month"
          value="23"
          isLoading={isLoading}
        />
        <StatCard
          icon={<TrendingUp className="h-5 w-5 text-blue-500" />}
          label="Approval Rate"
          value="95.6%"
          isLoading={isLoading}
        />
        <StatCard
          icon={<BarChart3 className="h-5 w-5 text-amber-500" />}
          label="Total Distance"
          value="78.5 km"
          isLoading={isLoading}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent History</CardTitle>
          <CardDescription>
            Archive of your submitted patrol reports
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
            ) : tasks.length > 0 ? (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{task.id}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-green-100 text-green-700`}
                        >
                          {task.remarks || "Approved"}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {task.route}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {task.date}
                        </span>
                        <span>{task.totalCheckpoints} checkpoints</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hidden sm:flex"
                    >
                      Details
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                No completed tasks found in history.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  isLoading,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  isLoading: boolean;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {label}
            </p>
            {isLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-2xl font-bold tracking-tight">{value}</div>
            )}
          </div>
          <div className="p-3 bg-muted rounded-xl">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

export default CompletedTasksPage;
