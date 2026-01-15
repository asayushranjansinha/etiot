import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ShieldAlert } from "lucide-react";
import { ROUTES } from "@/config";

/**
 * Unauthorized access page
 */
function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 p-4">
        <div className="flex justify-center">
          <ShieldAlert className="h-16 w-16 text-destructive" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Access Denied</h1>
          <p className="text-xl text-muted-foreground">Unauthorized</p>
          <p className="text-sm text-muted-foreground max-w-md">
            You do not have permission to access this page. Please contact your
            administrator if you believe this is an error.
          </p>
        </div>
        <Button asChild>
          <Link to={ROUTES.DASHBOARD}>
            <Home className="mr-2 h-4 w-4" />
            Go to Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default UnauthorizedPage;
