import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EsriMap } from "@/components/map/EsriMap";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronLeft,
  Search,
  Calendar,
  Trash2,
  GripVertical,
  Plus,
  Loader2,
} from "lucide-react";
import { patrolsApi } from "@/api";
import type { Checkpoint, PatrolRoute } from "@/types";

/**
 * Sortable Checkpoint Row Component
 */
function SortableCheckpointRow({
  checkpoint,
  onDelete,
}: {
  checkpoint: Checkpoint;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: checkpoint.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      className="group hover:bg-transparent border-gray-100"
    >
      <TableCell className="w-12">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500"
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </TableCell>
      <TableCell className="w-24">
        <div className="space-y-1">
          <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
            Point *
          </p>
          <Input
            value={checkpoint.sequence}
            readOnly
            className="h-10 bg-gray-50 border-none text-xs font-medium"
          />
        </div>
      </TableCell>
      <TableCell className="flex-1 min-w-[200px]">
        <div className="space-y-1">
          <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
            Name *
          </p>
          <Input
            defaultValue={checkpoint.name}
            className="h-10 border-0 border-b border-gray-200 rounded-none bg-transparent px-0 text-xs focus-visible:ring-0 focus-visible:border-blue-600"
          />
        </div>
      </TableCell>
      <TableCell className="min-w-[200px]">
        <div className="space-y-1">
          <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
            Location *
          </p>
          <Input
            value={`${checkpoint.latitude}, ${checkpoint.longitude}`}
            readOnly
            className="h-10 border-0 border-b border-gray-200 rounded-none bg-transparent px-0 text-xs focus-visible:ring-0"
          />
        </div>
      </TableCell>
      <TableCell className="w-48">
        <div className="space-y-1">
          <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
            Checkpoint *
          </p>
          <Input
            defaultValue={checkpoint.type}
            className="h-10 bg-gray-50 border-none text-xs font-medium"
          />
        </div>
      </TableCell>
      <TableCell className="w-12">
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-blue-50"
          onClick={() => onDelete(checkpoint.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}

/**
 * Patrol Assignment page redesigned for high-fidelity compliance
 */
function PatrolmanAssignmentPage() {
  const navigate = useNavigate();
  const { routeId } = useParams<{ routeId?: string }>();
  const [route, setRoute] = useState<PatrolRoute | null>(null);
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        if (routeId) {
          const fetchedRoute = await patrolsApi.getRouteById(routeId);
          if (fetchedRoute) {
            setRoute(fetchedRoute);
            setCheckpoints(
              fetchedRoute.checkpoints.map((cp) => ({
                ...cp,
                status: cp.status || "pending",
                type:
                  cp.type ||
                  (cp.sequence === 1
                    ? "Start point"
                    : cp.sequence === fetchedRoute.checkpoints.length
                    ? "End point"
                    : "Steel pipeline"),
              }))
            );
          }
        } else {
          // Default initial state
          setCheckpoints([
            {
              id: "1",
              sequence: 1,
              name: "Chembur naka",
              latitude: 40.712683,
              longitude: -74.006027,
              status: "pending",
              type: "Start point",
            },
            {
              id: "2",
              sequence: 2,
              name: "Valve station 1",
              latitude: 40.712683,
              longitude: -74.006027,
              status: "pending",
              type: "Steel pipeline",
            },
            {
              id: "3",
              sequence: 3,
              name: "Junction box 2",
              latitude: 40.712683,
              longitude: -74.006027,
              status: "pending",
              type: "Steel pipeline",
            },
            {
              id: "4",
              sequence: 4,
              name: "End point",
              latitude: 40.712683,
              longitude: -74.006027,
              status: "pending",
              type: "End point",
            },
          ]);
        }
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [routeId]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setCheckpoints((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);
        return newItems.map((item, idx) => ({ ...item, sequence: idx + 1 }));
      });
    }
  };

  const handleDelete = (id: string) => {
    setCheckpoints((prev) => {
      const filtered = prev.filter((cp) => cp.id !== id);
      return filtered.map((cp, idx) => ({ ...cp, sequence: idx + 1 }));
    });
  };

  const handleAssign = async () => {
    setIsAssigning(true);
    try {
      await patrolsApi.assignPatrolman({
        patrolman: "Ravi Kumar",
        patrolmanId: "usr_pat_002",
        route: route?.name || "Manual Route",
        routeId: routeId || "RTE-MAN-001",
        totalCheckpoints: checkpoints.length,
      });
      navigate("/assignments/list");
    } catch (error) {
      console.error("Failed to assign patrolman:", error);
    } finally {
      setIsAssigning(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="bg-[#F0F4F8] -m-6 p-6 space-y-6 min-h-screen text-left">
      {/* Back button */}
      <div className="flex items-center text-blue-600 text-xs font-bold gap-1">
        <ChevronLeft className="h-4 w-4" />
        <Link to="/assignments/list" className="hover:underline">
          Back
        </Link>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm p-8 space-y-10">
        <h1 className="text-xl font-bold text-gray-900">Patrol route</h1>

        {/* Map Section */}
        <div className="h-[400px] border border-gray-100 rounded-sm overflow-hidden bg-blue-50 relative group">
          <EsriMap checkpoints={checkpoints} zoom={13} />
          {/* Search Overlay */}
          <div className="absolute top-6 left-6 w-[350px] bg-white shadow-lg pointer-events-auto z-50">
            <div className="p-4 space-y-3">
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-tighter">
                Search area
              </p>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Enter a location"
                  className="pl-10 h-10 border-gray-100 bg-white text-xs rounded-none focus-visible:ring-1 focus-visible:ring-blue-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Route Details */}
        <div className="space-y-6">
          <h2 className="text-sm font-bold text-gray-900">Route details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1.5">
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
                Start date *
              </p>
              <div className="relative">
                <Input
                  value="20 Nov, 2025"
                  readOnly
                  className="h-10 bg-white border-gray-100 text-xs font-bold pr-10"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
                End date *
              </p>
              <div className="relative">
                <Input
                  value="20 Dec, 2025"
                  readOnly
                  className="h-10 bg-white border-gray-100 text-xs font-bold pr-10"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
                Route distance *
              </p>
              <Input
                value="12.4 km"
                readOnly
                className="h-10 bg-gray-50 border-none text-xs font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
                Total checkpoints *
              </p>
              <Input
                value={checkpoints.length.toString()}
                readOnly
                className="h-10 bg-gray-50 border-none text-xs font-medium"
              />
            </div>
          </div>
        </div>

        {/* Checkpoint Details */}
        <div className="space-y-6 pt-4">
          <h2 className="text-sm font-bold text-gray-900">
            Checkpoint details
          </h2>
          <div className="border border-gray-100 rounded-sm">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <Table>
                <TableBody>
                  <SortableContext
                    items={checkpoints.map((cp) => cp.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {checkpoints.map((cp) => (
                      <SortableCheckpointRow
                        key={cp.id}
                        checkpoint={cp}
                        onDelete={handleDelete}
                      />
                    ))}
                  </SortableContext>
                </TableBody>
              </Table>
            </DndContext>
          </div>
          <Button
            variant="outline"
            className="text-blue-600 border-blue-200 text-xs font-bold h-10 gap-2"
          >
            <Plus className="h-4 w-4" /> Add checkpoint
          </Button>
        </div>

        {/* Patrolman Details */}
        <div className="space-y-6 pt-10 border-t">
          <h2 className="text-sm font-bold text-gray-900">Patrolman details</h2>
          <div className="space-y-2">
            <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">
              Select patrolman *
            </p>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-[11px] text-gray-500">
                Please select a patrolman for this project
              </p>
              <Button
                variant="outline"
                className="border-blue-500 text-blue-600 font-bold rounded-full px-8 text-xs h-10"
              >
                Select patrolman
              </Button>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-10 border-t">
          <Button
            variant="outline"
            className="border-blue-500 text-blue-600 font-bold rounded-full px-12 text-xs h-12"
            onClick={() => navigate("/assignments/list")}
          >
            Cancel
          </Button>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-blue-600 font-bold text-xs"
              onClick={() => navigate("/assignments/list")}
            >
              Save as draft
            </Button>
            <Button
              className="bg-[#1556B8] hover:bg-blue-700 text-white font-bold rounded-full px-12 text-xs h-12"
              onClick={handleAssign}
              disabled={isAssigning}
            >
              {isAssigning ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                "Assign patrolman"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatrolmanAssignmentPage;
