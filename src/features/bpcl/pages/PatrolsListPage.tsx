import { useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { type ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/common/PageHeader";
import { DataTable } from "@/components/common/DataTable";
import { Button } from "@/components/ui/button";
import { patrolsApi } from "@/api";
import type { Patrol, PaginationParams, PaginatedResponse } from "@/types";
import { Eye, FileText } from "lucide-react";

/**
 * Status badge component
 */
function StatusBadge({ status }: { status: Patrol["status"] }) {
  const colors = {
    pending: "bg-amber-100 text-amber-700",
    in_progress: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-gray-100 text-gray-500",
  };

  const labels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}
    >
      {labels[status]}
    </span>
  );
}

/**
 * Patrol List page for BPCL Engineers
 * Features server-side pagination
 */
function PatrolsListPage() {
  // Define table columns
  const columns: ColumnDef<Patrol, unknown>[] = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "Patrol ID",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.id}</span>
        ),
      },
      {
        accessorKey: "patrolman",
        header: "Patrolman",
      },
      {
        accessorKey: "route",
        header: "Route",
      },
      {
        accessorKey: "date",
        header: "Date",
      },
      {
        accessorKey: "startTime",
        header: "Time",
        cell: ({ row }) => (
          <span>
            {row.original.startTime} - {row.original.endTime}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        accessorKey: "checkpointsCompleted",
        header: "Progress",
        cell: ({ row }) => (
          <span>
            {row.original.checkpointsCompleted}/{row.original.totalCheckpoints}{" "}
            checkpoints
          </span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link to={`/patrols/routes/${row.original.routeId}`}>
                <Eye className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon">
              <FileText className="h-4 w-4" />
            </Button>
          </div>
        ),
      },
    ],
    []
  );

  // Fetch function for DataTable
  const fetchPatrols = useCallback(
    async (params: PaginationParams): Promise<PaginatedResponse<Patrol>> => {
      return patrolsApi.getPatrols(params);
    },
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patrol List"
        description="View and manage all patrol records with server-side pagination"
      >
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        fetchData={fetchPatrols}
        initialPageSize={10}
      />
    </div>
  );
}

export default PatrolsListPage;
