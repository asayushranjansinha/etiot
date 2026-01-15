import { useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { type ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/common/PageHeader";
import { DataTable } from "@/components/common/DataTable";
import { Button } from "@/components/ui/button";
import { patrolsApi } from "@/api";
import type { Patrol, PaginationParams, PaginatedResponse } from "@/types";
import { UserPlus, Eye } from "lucide-react";

/**
 * Status badge component for assignments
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
      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${colors[status]}`}
    >
      {labels[status]}
    </span>
  );
}

/**
 * Assignment List page for TPI Engineers (Patrol Assignment)
 */
function AssignmentListPage() {
  const navigate = useNavigate();

  // Define table columns matching high-fidelity standards
  const columns: ColumnDef<Patrol, unknown>[] = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "Assignment ID",
        cell: ({ row }) => (
          <span className="font-bold text-gray-900">{row.original.id}</span>
        ),
      },
      {
        accessorKey: "patrolman",
        header: "Patrolman",
        cell: ({ row }) => (
          <div className="flex flex-col text-left">
            <span className="text-xs font-black text-gray-900 leading-tight">
              {row.original.patrolman}
            </span>
            <span className="text-[10px] text-gray-400 font-medium">
              ID: {row.original.patrolmanId}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "route",
        header: "Route / Area",
        cell: ({ row }) => (
          <div className="flex flex-col text-left">
            <span className="text-xs font-black text-gray-900 leading-tight">
              {row.original.route}
            </span>
            <span className="text-[10px] text-gray-400 font-medium">
              {row.original.totalCheckpoints} Checkpoints
            </span>
          </div>
        ),
      },
      {
        accessorKey: "date",
        header: "Scheduled Date",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-700">
              {row.original.date}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            >
              <Link to={`/assignments/patrolman/${row.original.routeId}`}>
                <Eye className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-[10px] font-bold border-blue-200 text-blue-600 hover:bg-blue-50 h-8 rounded-full px-4"
              onClick={() =>
                navigate(`/assignments/patrolman/${row.original.routeId}`)
              }
            >
              Assign
            </Button>
          </div>
        ),
      },
    ],
    [navigate]
  );

  // Fetch function for assignments (reusing getPatrols)
  const fetchAssignments = useCallback(
    async (params: PaginationParams): Promise<PaginatedResponse<Patrol>> => {
      return patrolsApi.getPatrols(params);
    },
    []
  );

  return (
    <div className="bg-[#F0F4F8] -m-6 p-6 space-y-6 min-h-screen text-left">
      <PageHeader
        title="Patrol Assignments"
        description="Manage and assign patrolmen to specific routes"
      >
        <Button
          className="bg-[#1556B8] hover:bg-blue-700 text-white font-bold rounded-full px-6 text-xs h-10 gap-2"
          onClick={() => navigate("/assignments/patrolman")}
        >
          <UserPlus className="h-4 w-4" />
          Assign patrolman
        </Button>
      </PageHeader>

      <div className="bg-white border border-gray-100 shadow-sm p-6 rounded-sm">
        <DataTable
          columns={columns}
          fetchData={fetchAssignments}
          initialPageSize={10}
        />
      </div>
    </div>
  );
}

export default AssignmentListPage;
