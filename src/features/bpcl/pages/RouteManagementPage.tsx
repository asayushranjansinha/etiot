import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { patrolsApi } from "@/api";
import type { PatrolRoute } from "@/types";
import { Map, MapPin, Clock, ArrowRight, Loader2, Plus } from "lucide-react";

/**
 * Route Management page for BPCL Engineers
 * Lists all patrol routes with links to route details
 */
function RouteManagementPage() {
  const [routes, setRoutes] = useState<PatrolRoute[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await patrolsApi.getRoutes();
        setRoutes(data);
      } catch (error) {
        console.error("Failed to load routes:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadRoutes();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Route Management"
        description="Manage patrol routes and checkpoints with interactive maps"
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Route
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {routes.map((route) => (
          <Card
            key={route.id}
            className={route.status === "inactive" ? "opacity-60" : ""}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    {route.name}
                  </CardTitle>
                  <CardDescription>{route.description}</CardDescription>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    route.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {route.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{route.checkpoints.length} checkpoints</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{route.estimatedTime} min</span>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Distance:</span> {route.distance}{" "}
                km
              </div>

              <Button variant="outline" className="w-full" asChild>
                <Link to={`/patrols/routes/${route.id}`}>
                  View Route Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default RouteManagementPage;
