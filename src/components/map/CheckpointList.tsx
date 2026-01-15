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
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, MapPin } from "lucide-react";
import type { Checkpoint } from "@/types";

interface SortableCheckpointProps {
  checkpoint: Checkpoint;
}

/**
 * Individual sortable checkpoint item
 */
function SortableCheckpoint({ checkpoint }: SortableCheckpointProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: checkpoint.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 p-3 bg-card border rounded-lg ${
        isDragging ? "shadow-lg ring-2 ring-primary" : ""
      }`}
    >
      <button
        type="button"
        className="cursor-grab hover:bg-muted p-1 rounded"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-5 w-5 text-muted-foreground" />
      </button>

      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
        {checkpoint.sequence}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{checkpoint.name}</p>
        {checkpoint.description && (
          <p className="text-sm text-muted-foreground truncate">
            {checkpoint.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <MapPin className="h-3 w-3" />
        <span>
          {checkpoint.latitude.toFixed(4)}, {checkpoint.longitude.toFixed(4)}
        </span>
      </div>
    </div>
  );
}

interface CheckpointListProps {
  checkpoints: Checkpoint[];
  onReorder: (newCheckpoints: Checkpoint[]) => void;
}

/**
 * Sortable checkpoint list with drag-and-drop
 */
export function CheckpointList({
  checkpoints,
  onReorder,
}: CheckpointListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = checkpoints.findIndex((cp) => cp.id === active.id);
      const newIndex = checkpoints.findIndex((cp) => cp.id === over.id);

      const reorderedCheckpoints = arrayMove(
        checkpoints,
        oldIndex,
        newIndex
      ).map((cp, index) => ({
        ...cp,
        sequence: index + 1,
      }));

      onReorder(reorderedCheckpoints);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={checkpoints.map((cp) => cp.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {checkpoints
            .sort((a, b) => a.sequence - b.sequence)
            .map((checkpoint) => (
              <SortableCheckpoint key={checkpoint.id} checkpoint={checkpoint} />
            ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
