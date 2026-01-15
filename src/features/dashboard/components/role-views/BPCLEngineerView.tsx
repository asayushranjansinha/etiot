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
import { ClipboardCheck, MessageSquare, Eye, ArrowRight } from "lucide-react";
import { patrolsApi } from "@/api";
import type { Patrol } from "@/types";
import { Link } from "react-router-dom";

/**
 * BPCL Engineer specific dashboard content
 * Features: Review patrol progress and add remarks
 */
export function BPCLEngineerDashboard() {
  const [pendingReports, setPendingReports] = useState<Patrol[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      setIsLoading(true);
      try {
        const response = await patrolsApi.getPatrols({
          page: 1,
          pageSize: 5,
          sortBy: "date",
          sortOrder: "desc",
        });
        setPendingReports(
          response.data.filter((p) => p.status === "completed").slice(0, 3)
        );
      } catch (error) {
        console.error("Dashboard: Failed to load reports", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadReports();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              Patrol Reports for Review
            </CardTitle>
            <CardDescription>Recently completed patrols</CardDescription>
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
              ) : pendingReports.length > 0 ? (
                pendingReports.map((report) => (
                  <PatrolReport
                    key={report.id}
                    patrolId={report.id}
                    patrolman={report.patrolman}
                    date={report.date}
                    status="Pending Review"
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-xl">
                  No pending reviews.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Management Center
            </CardTitle>
            <CardDescription>Network and route management</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/patrols/list">
                <span className="flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  All Patrol Logs
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            </Button>
            <Button
              className="w-full justify-between h-12 px-4 group"
              variant="outline"
              asChild
            >
              <Link to="/patrols/routes">
                <span className="flex items-center">
                  <ClipboardCheck className="mr-2 h-4 w-4" />
                  Patrol Route Config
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
 * Patrol report item component
 */
function PatrolReport({
  patrolId,
  patrolman,
  date,
  status,
}: {
  patrolId: string;
  patrolman: string;
  date: string;
  status: string;
}) {
  const statusColor =
    {
      "Pending Review": "bg-amber-100 text-amber-700",
      "Needs Revision": "bg-red-100 text-red-700",
      Approved: "bg-green-100 text-green-700",
    }[status] ?? "bg-gray-100 text-gray-700";

  return (
    <div className="flex items-center justify-between p-3 rounded-xl border hover:bg-muted/30 transition-colors">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-bold text-sm tracking-tight">{patrolId}</p>
          <span
            className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${statusColor}`}
          >
            {status}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 truncate">
          {patrolman}
        </p>
        <p className="text-[10px] text-muted-foreground mt-1 font-medium">
          {date}
        </p>
      </div>
      <Button
        size="sm"
        variant="ghost"
        className="shrink-0 h-8 rounded-lg ml-2"
        asChild
      >
        <Link to={`/patrols/list?id=${patrolId}`}>Review</Link>
      </Button>
    </div>
  );
}
