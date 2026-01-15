import { Loader2 } from "lucide-react";

/**
 * Loading spinner component for suspense fallbacks
 */
export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}
