import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EsriMap } from "@/components/map/EsriMap";
import { CheckpointList } from "@/components/map/CheckpointList";
import { patrolsApi } from "@/api";
import type { PatrolRoute, Checkpoint } from "@/types";
import {
  ArrowLeft,
  Save,
  Clock,
  MapPin,
  RotateCcw,
  Loader2,
} from "lucide-react";

/**
 * Route Details page with ESRI map and drag-drop checkpoint reordering
 */
function RouteDetailsPage() {
  const { routeId } = useParams<{ routeId: string }>();
  const [route, setRoute] = useState<PatrolRoute | null>(null);
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [originalCheckpoints, setOriginalCheckpoints] = useState<Checkpoint[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load route data
  useEffect(() => {
    const loadRoute = async () => {
      if (!routeId) return;

      setIsLoading(true);
      try {
        const data = await patrolsApi.getRouteById(routeId);
        if (data) {
          setRoute(data);
          setCheckpoints(data.checkpoints);
          setOriginalCheckpoints(data.checkpoints);
        }
      } catch (error) {
        console.error("Failed to load route:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadRoute();
  }, [routeId]);

  // Handle checkpoint reorder
  const handleReorder = (newCheckpoints: Checkpoint[]) => {
    setCheckpoints(newCheckpoints);
    setHasChanges(true);
  };

  // Reset to original order
  const handleReset = () => {
    setCheckpoints(originalCheckpoints);
    setHasChanges(false);
  };

  // Save new order
  const handleSave = async () => {
    if (!routeId) return;

    setIsSaving(true);
    try {
      await patrolsApi.updateCheckpointOrder(routeId, checkpoints);
      setOriginalCheckpoints(checkpoints);
      setHasChanges(false);
    } catch (error) {
      console.error("Failed to save checkpoint order:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!route) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Route not found</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link to="/patrols/routes">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Routes
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title={route.name} description={route.description}>
        <Button variant="outline" asChild>
          <Link to="/patrols/routes">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
      </PageHeader>

      {/* Route info cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{route.sector}</div>
            <p className="text-sm text-muted-foreground">Sector</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{route.distance} km</div>
            <p className="text-sm text-muted-foreground">Total Distance</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {route.estimatedTime} min
            </div>
            <p className="text-sm text-muted-foreground">Estimated Time</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {checkpoints.length}
            </div>
            <p className="text-sm text-muted-foreground">Checkpoints</p>
          </CardContent>
        </Card>
      </div>

      {/* Main content - Map and Checkpoints */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Checkpoint List with Drag & Drop */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Checkpoints</CardTitle>
                <CardDescription>
                  Drag and drop to reorder checkpoints. Changes will reflect on
                  the map.
                </CardDescription>
              </div>
              {hasChanges && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    disabled={isSaving}
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                  <Button size="sm" onClick={handleSave} disabled={isSaving}>
                    {isSaving ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    Save Order
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {checkpoints.length > 0 ? (
              <CheckpointList
                checkpoints={checkpoints}
                onReorder={handleReorder}
              />
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No checkpoints defined for this route.
              </p>
            )}
          </CardContent>
        </Card>

        {/* ESRI Map */}
        <Card>
          <CardHeader>
            <CardTitle>Route Map</CardTitle>
            <CardDescription>
              Interactive map showing the patrol route and checkpoints
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[500px]">
              <EsriMap checkpoints={checkpoints} zoom={14} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default RouteDetailsPage;
