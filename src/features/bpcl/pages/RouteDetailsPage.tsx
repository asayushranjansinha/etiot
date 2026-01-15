import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EsriMap } from "@/components/map/EsriMap";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { patrolsApi } from "@/api";
import type { PatrolRoute, Anomaly } from "@/types";
import {
  ChevronLeft,
  Share,
  Calendar,
  Clock,
  Download,
  Loader2,
  FileText,
  ArrowRight,
} from "lucide-react";

/**
 * Read-only Label + Field component matching Figma styles
 */
function ReportField({
  label,
  value,
  icon: Icon,
  required,
}: {
  label: string;
  value: string;
  icon?: React.ElementType;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5 text-left">
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
        {label} {required && <span className="text-red-500">*</span>}
      </p>
      <div className="relative">
        <Input
          value={value}
          readOnly
          className="h-10 bg-gray-50 border-gray-100 text-xs font-medium focus-visible:ring-0"
        />
        {Icon && (
          <Icon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        )}
      </div>
    </div>
  );
}

/**
 * Anomaly Section Component
 */
function AnomalySection({ anomaly }: { anomaly: Anomaly }) {
  return (
    <div className="p-6 border border-gray-100 bg-white space-y-6 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReportField label="Anomaly title" value={anomaly.title} required />
        <div /> {/* Spacer */}
        <ReportField label="Anomaly ID" value={anomaly.id} required />
        <ReportField label="Anomaly type" value={anomaly.type} required />
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
          Location *
        </p>
        <div className="flex gap-2">
          <Input
            value={anomaly.location}
            readOnly
            className="h-10 bg-gray-50 border-gray-100 text-xs font-medium flex-1"
          />
          <Button
            variant="outline"
            size="sm"
            className="h-10 px-4 text-blue-600 border-blue-200 text-xs font-bold gap-2"
          >
            View on map
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
          Uploaded media *
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 border border-dashed border-gray-200 bg-gray-50/30"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white border border-gray-100 rounded shadow-sm">
                  <FileText className="h-4 w-4 text-gray-400" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-gray-700">
                    Work report.png
                  </p>
                  <button className="text-[10px] text-blue-600 font-medium hover:underline">
                    Click to view
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-400">200KB</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 text-blue-600"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
          Description *
        </p>
        <div className="p-3 bg-gray-50 border border-gray-100 rounded-sm min-h-[60px] text-xs text-gray-600 leading-relaxed">
          {anomaly.description}
        </div>
      </div>

      <div className="flex justify-end items-center gap-2 pt-2">
        <p className="text-[10px] text-gray-500 font-medium italic">
          If this anomaly is critical, you can assign a maintenance task to the
          contractor
        </p>
        <button className="text-[10px] text-blue-600 font-bold hover:underline flex items-center gap-1">
          Assign task <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

/**
 * Route Details page redesigned for Figma 'Route Completion Report' standards
 */
function RouteDetailsPage() {
  const { routeId } = useParams<{ routeId: string }>();
  const [route, setRoute] = useState<PatrolRoute | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRoute = async () => {
      if (!routeId) return;
      setIsLoading(true);
      try {
        const data = await patrolsApi.getRouteById(routeId);
        if (data) setRoute(data);
      } catch (error) {
        console.error("Failed to load route:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadRoute();
  }, [routeId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!route) return <div>Route not found</div>;

  return (
    <div className="bg-[#F0F4F8] -m-6 p-6 space-y-8 min-h-screen">
      {/* Top Header - Overview */}
      <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm">
        <div className="flex items-center text-blue-600 text-xs font-bold gap-1 mb-8">
          <ChevronLeft className="h-4 w-4" />
          <Link to="/patrols/list" className="hover:underline">
            Back
          </Link>
        </div>

        <h1 className="text-xl font-bold text-gray-900 mb-8 text-left">
          Patrol overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-12">
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Assigned to
            </p>
            <p className="text-xs font-black text-gray-900">Ashish Kumar</p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Patrolman ID
            </p>
            <p className="text-xs font-black text-gray-900">PAT-001</p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Start point
            </p>
            <p className="text-xs font-black text-gray-900">Point A</p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              End point
            </p>
            <p className="text-xs font-black text-gray-900">Point B</p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Area
            </p>
            <p className="text-xs font-black text-gray-900">{route.name}</p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Status
            </p>
            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mt-1">
              Completed
            </span>
          </div>
        </div>
      </div>

      {/* Main Report Body */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8 space-y-10">
        {/* Title & Date */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-gray-900">
              Route completion report
            </h2>
            <button className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline">
              <Share className="h-3 w-3" /> Export
            </button>
          </div>
          <div className="relative w-full md:w-64">
            <Input
              value="20 Nov, 2025"
              readOnly
              className="h-10 bg-gray-50 border-gray-100 text-xs font-bold pl-3 pr-10"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Route Details (Map) */}
        <div className="space-y-4 text-left">
          <h3 className="text-sm font-bold text-gray-900">Route details</h3>
          <div className="h-[400px] border border-gray-100 rounded-sm overflow-hidden bg-blue-50 relative">
            <EsriMap checkpoints={route.checkpoints} zoom={13} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ReportField label="Route distance" value="12.4 km" required />
          <ReportField
            label="Route distance covered"
            value="12.4 km"
            required
          />
          <ReportField
            label="Total duration"
            value="01:15:23"
            icon={Clock}
            required
          />
        </div>

        {/* Checkpoint Details Table */}
        <div className="space-y-6 text-left">
          <h3 className="text-sm font-bold text-gray-900">
            Checkpoint details
          </h3>
          <div className="border border-gray-100 rounded-sm">
            <Table>
              <TableBody>
                {route.checkpoints.map((cp, idx) => (
                  <TableRow
                    key={cp.id}
                    className="hover:bg-transparent border-gray-50"
                  >
                    <TableCell className="w-1/4 py-4">
                      <p className="text-[10px] text-gray-400 font-medium">
                        Point
                      </p>
                      <p className="text-sm font-black text-gray-800 leading-tight mt-1">
                        {idx + 1}
                      </p>
                    </TableCell>
                    <TableCell className="w-1/2 py-4">
                      <p className="text-[10px] text-gray-400 font-medium">
                        Name
                      </p>
                      <p className="text-sm font-black text-gray-800 leading-tight mt-1">
                        {cp.name}
                      </p>
                    </TableCell>
                    <TableCell className="w-1/4 py-4 text-right">
                      <p className="text-[10px] text-gray-400 font-medium mb-1">
                        Status
                      </p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          idx === 2
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {idx === 2 ? "Skipped" : "Completed"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Checkpoint Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <ReportField label="Total checkpoints" value="4" required />
          <ReportField label="Checkpoints completed" value="3" required />
          <ReportField label="Checkpoints skipped" value="1" required />
        </div>

        {/* Offline Details */}
        <div className="space-y-6 border-t pt-10 text-left">
          <h3 className="text-sm font-bold text-gray-900">
            Offline/route violation details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ReportField
              label="Offline duration"
              value="15:23"
              icon={Clock}
              required
            />
          </div>
          <div className="space-y-1.5">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
              Remarks *
            </p>
            <div className="p-3 bg-gray-50 border border-gray-100 rounded-sm text-xs text-gray-600 leading-relaxed font-medium">
              Added more detailed information about the work completed and add
              clearer photos of the site.
            </div>
          </div>
        </div>

        {/* Anomaly Details */}
        <div className="space-y-6 border-t pt-10 text-left">
          <h3 className="text-sm font-bold text-gray-900">Anomaly details</h3>
          <div className="space-y-6">
            <AnomalySection
              anomaly={{
                title: "Steel pipeline leakage",
                id: "issue-001",
                type: "Steel pipeline",
                location: "40.712683, -74.006027",
                severity: "High",
                status: "Open",
                date: "20 Nov, 2025",
                description:
                  "Added more detailed information about the work completed and add clearer photos of the site.",
              }}
            />
            <AnomalySection
              anomaly={{
                title: "Unknown excavation",
                id: "issue-002",
                type: "Unauthorised excavation",
                location: "40.712683, -74.006027",
                severity: "Medium",
                status: "Open",
                date: "20 Nov, 2025",
                description:
                  "Added more detailed information about the work completed and add clearer photos of the site.",
              }}
            />
          </div>
        </div>

        {/* Remarks Section Footer */}
        <div className="border-t pt-10 text-left">
          <Tabs defaultValue="add" className="w-full">
            <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-auto p-0 gap-12">
              <TabsTrigger
                value="add"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-4 text-xs font-bold uppercase tracking-tight data-[state=active]:text-blue-600"
              >
                Add a remark
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-4 text-xs font-bold uppercase tracking-tight data-[state=active]:text-blue-600"
              >
                Remark History
              </TabsTrigger>
            </TabsList>

            <div className="py-8 space-y-8">
              <div className="space-y-2">
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-tighter">
                  Remarks
                </p>
                <textarea
                  placeholder="Enter your observations and remarks here..."
                  className="w-full min-h-[100px] bg-gray-50 border border-gray-100 rounded-sm p-4 text-xs focus:outline-none focus:ring-1 focus:ring-blue-100"
                />
              </div>

              <div className="flex items-center justify-between border-t pt-6">
                <Button
                  variant="outline"
                  className="border-blue-200 text-blue-600 font-bold px-8 h-10 rounded-full text-xs"
                >
                  Cancel
                </Button>
                <Button className="bg-[#E9ECEF] text-gray-400 hover:bg-gray-200 font-bold px-10 h-10 rounded-full text-xs cursor-not-allowed">
                  Submit
                </Button>
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default RouteDetailsPage;
