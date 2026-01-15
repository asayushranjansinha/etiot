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
import { Clock, MapPin, CheckSquare, Camera, AlertCircle } from "lucide-react";
import { tasksApi } from "@/api";
import { useAppSelector } from "@/hooks";
import type { Patrol, PatrolStatus } from "@/types";

/**
 * Active Assignments page for Patrolman
 */
function ActiveAssignmentsPage() {
  const { user } = useAppSelector((state) => state.auth);
  const [tasks, setTasks] = useState<Patrol[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const data = await tasksApi.getActiveTasks(user.id);
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch active tasks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const handleStatusUpdate = async (taskId: string, currentStatus: string) => {
    const newStatus =
      currentStatus === "pending" ? "in_progress" : currentStatus;
    if (newStatus === currentStatus) return; // Already in progress

    try {
      await tasksApi.updateTaskStatus(taskId, newStatus as PatrolStatus);
      await fetchTasks(); // Refresh list to show updated status
    } catch (error) {
      console.error("Failed to update task status:", error);
    }
  };

  const handleAddPhoto = () => {
    // Simulated photo upload
    alert(
      "Photo upload triggered. In a real integration, this would open the camera/gallery and upload to the server via API."
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Active Assignments"
        description="Your current patrol assignments"
      />

      <div className="space-y-4">
        {isLoading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 w-full">
                    <Skeleton className="h-5 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-full rounded-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-9 w-32" />
                  <Skeleton className="h-9 w-32" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : tasks.length > 0 ? (
          tasks.map((task) => (
            <Card
              key={task.id}
              className={
                task.status === "in_progress" ? "border-primary shadow-sm" : ""
              }
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="text-left">
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      {task.route}
                    </CardTitle>
                    <CardDescription>
                      {task.remarks || "Patrol Task"} • {task.id}
                    </CardDescription>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${
                      task.status === "in_progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {task.status.replace("_", " ")}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {task.startTime} - {task.endTime}
                  </span>
                  <span>Assignee: {task.patrolman}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{
                        width: `${
                          (task.checkpointsCompleted / task.totalCheckpoints) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium">
                    {task.checkpointsCompleted}/{task.totalCheckpoints}{" "}
                    checkpoints
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={() => handleStatusUpdate(task.id, task.status)}
                  >
                    <CheckSquare className="mr-2 h-4 w-4" />
                    {task.status === "in_progress"
                      ? "Continue Patrol"
                      : "Start Patrol"}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleAddPhoto}>
                    <Camera className="mr-2 h-4 w-4" />
                    Add Photo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-xl">
            <AlertCircle className="h-10 w-10 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No Active Assignments</h3>
            <p className="text-muted-foreground max-w-sm">
              You don't have any patrol tasks assigned at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ActiveAssignmentsPage;
