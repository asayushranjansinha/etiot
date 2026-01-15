import { useState, useEffect } from "react";
import { useAppSelector } from "@/hooks";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROLE_DISPLAY_NAMES } from "@/config/constants";
import { patrolsApi } from "@/api";
import { Skeleton } from "@/components/ui/skeleton";
import type { DashboardStats } from "@/types";

// Role-specific dashboard content imports
import { TPIEngineerDashboard } from "../components/role-views/TPIEngineerView";
import { ContractorDashboard } from "../components/role-views/ContractorView";
import { BPCLEngineerDashboard } from "../components/role-views/BPCLEngineerView";
import { PatrolmanDashboard } from "../components/role-views/PatrolmanView";

/**
 * Main dashboard page - renders role-specific content
 */
function DashboardPage() {
  const { user } = useAppSelector((state) => state.auth);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const data = await patrolsApi.getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (!user) {
    return null;
  }

  const roleName = ROLE_DISPLAY_NAMES[user.role] ?? user.role;

  /**
   * Render role-specific dashboard content
   */
  const renderDashboardContent = () => {
    switch (user.role) {
      case "TPI_Engineer":
        return <TPIEngineerDashboard />;
      case "Contractor":
        return <ContractorDashboard />;
      case "BPCL_Engineer":
        return <BPCLEngineerDashboard />;
      case "Patrolman":
        return <PatrolmanDashboard />;
      default:
        return <DefaultDashboard />;
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${user.name}`}
        description={`${roleName} Dashboard`}
      />

      {/* Stats overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Patrols"
          value={stats?.activePatrols?.toString()}
          description={stats?.activeChange}
          isLoading={isLoading}
        />
        <StatsCard
          title="Pending Tasks"
          value={stats?.pendingTasks?.toString()}
          description={stats?.pendingChange}
          isLoading={isLoading}
        />
        <StatsCard
          title="Incidents"
          value={stats?.incidentsFound?.toString()}
          description={stats?.incidentsChange}
          isLoading={isLoading}
        />
        <StatsCard
          title="Completion Rate"
          value={stats?.completionRate}
          description={stats?.rateChange}
          isLoading={isLoading}
        />
      </div>

      {/* Role-specific content */}
      {renderDashboardContent()}
    </div>
  );
}

/**
 * Stats card component
 */
function StatsCard({
  title,
  value,
  description,
  isLoading,
}: {
  title: string;
  value?: string;
  description?: string;
  isLoading?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold">{value || "0"}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * Default dashboard for unknown roles
 */
function DefaultDashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dashboard</CardTitle>
        <CardDescription>
          Welcome to the BPCL Pipeline Management System
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Select an option from the sidebar to get started.
        </p>
      </CardContent>
    </Card>
  );
}

export default DashboardPage;
