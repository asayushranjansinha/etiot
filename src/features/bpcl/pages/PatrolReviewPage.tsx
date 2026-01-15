import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, MessageSquare, Check, X } from "lucide-react";

/**
 * Patrol Review page for BPCL Engineers
 */
function PatrolReviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Patrol Review"
        description="Review patrol progress and add remarks"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <PatrolReportCard
            id="PTR-001"
            patrolman="Vijay Patel"
            route="Sector A-1"
            date="Today, 10:30 AM"
            status="Pending Review"
            summary="Routine patrol completed. Minor corrosion observed at junction point 3. Recommended preventive maintenance within 2 weeks."
          />
          <PatrolReportCard
            id="PTR-002"
            patrolman="Ravi Kumar"
            route="Sector B-2"
            date="Today, 09:15 AM"
            status="Needs Revision"
            summary="Completed patrol of assigned route. All parameters within normal range. No anomalies detected."
          />
          <PatrolReportCard
            id="PTR-003"
            patrolman="Suresh Singh"
            route="Sector C-3"
            date="Yesterday"
            status="Approved"
            summary="Patrol completed successfully. Vegetation clearance required near marker 47. Scheduled for next maintenance cycle."
          />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Review Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Needs Revision</span>
                <span className="font-medium">1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Approved Today</span>
                <span className="font-medium">5</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Remarks</CardTitle>
              <CardDescription>Your latest feedback</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <RemarkItem
                patrolman="Vijay Patel"
                remark="Good observation on corrosion. Please include photos next time."
              />
              <RemarkItem
                patrolman="Ravi Kumar"
                remark="Report approved. Continue monitoring sector B-2."
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PatrolReportCard({
  id,
  patrolman,
  route,
  date,
  status,
  summary,
}: {
  id: string;
  patrolman: string;
  route: string;
  date: string;
  status: string;
  summary: string;
}) {
  const isPending = status === "Pending Review";
  const needsRevision = status === "Needs Revision";

  return (
    <Card className={needsRevision ? "border-amber-200" : ""}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5" />
              {id}
            </CardTitle>
            <CardDescription>
              {patrolman} • {route} • {date}
            </CardDescription>
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              status === "Pending Review"
                ? "bg-amber-100 text-amber-700"
                : status === "Needs Revision"
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {status}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{summary}</p>

        {(isPending || needsRevision) && (
          <div className="flex items-center gap-2">
            <Button size="sm" className="gap-1">
              <Check className="h-4 w-4" />
              Approve
            </Button>
            <Button size="sm" variant="outline" className="gap-1">
              <X className="h-4 w-4" />
              Request Revision
            </Button>
            <Button size="sm" variant="ghost" className="gap-1">
              <MessageSquare className="h-4 w-4" />
              Add Remark
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RemarkItem({
  patrolman,
  remark,
}: {
  patrolman: string;
  remark: string;
}) {
  return (
    <div className="text-sm">
      <p className="font-medium">{patrolman}</p>
      <p className="text-muted-foreground">{remark}</p>
    </div>
  );
}

export default PatrolReviewPage;
