import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertTriangle,
  Upload,
  MapPin,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { incidentsApi } from "@/api";
import type { IncidentSeverity } from "@/types";

interface IncidentFormData {
  title: string;
  location: string;
  severity?: IncidentSeverity;
  description: string;
  assignee: string;
}

/**
 * New Incident Report page for Contractors
 */
function IncidentNewPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState<IncidentFormData>({
    title: "",
    location: "",
    description: "",
    assignee: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await incidentsApi.createIncident(formData);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/incidents/list");
      }, 2000);
    } catch (error) {
      console.error("Failed to report incident:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <CheckCircle2 className="h-16 w-16 text-green-500 animate-bounce" />
        <h2 className="text-xl font-bold">Incident Reported Successfully</h2>
        <p className="text-gray-500 text-sm">Redirecting to incident list...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Report New Incident"
        description="Submit a new incident report"
      />

      <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Incident Details
            </CardTitle>
            <CardDescription>
              Provide details about the incident
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-left">
              <Label htmlFor="title">Incident Title *</Label>
              <Input
                id="title"
                required
                placeholder="Brief description of the incident"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
              />
            </div>

            <div className="space-y-2 text-left">
              <Label htmlFor="location">Location *</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="location"
                  required
                  placeholder="Pipeline section or landmark"
                  className="pl-10"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <Label htmlFor="severity">Severity *</Label>
              <select
                id="severity"
                required
                className="w-full h-10 px-3 py-2 text-sm bg-background border rounded-md"
                value={formData.severity || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    severity: e.target.value as IncidentSeverity,
                  }))
                }
              >
                <option value="">Select severity</option>
                <option value="High">
                  High - Immediate attention required
                </option>
                <option value="Medium">Medium - Needs prompt attention</option>
                <option value="Low">Low - Can be scheduled</option>
              </select>
            </div>

            <div className="space-y-2 text-left">
              <Label htmlFor="description">Description *</Label>
              <textarea
                id="description"
                required
                className="w-full p-3 text-sm border bg-background rounded-md min-h-[150px]"
                placeholder="Detailed description of the incident..."
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Attachments
            </CardTitle>
            <CardDescription>Upload photos or documents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center bg-gray-50/50">
              <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop files here, or click to browse
              </p>
              <Button type="button" variant="outline" size="sm">
                Browse Files
              </Button>
            </div>

            <div className="pt-4 border-t text-left">
              <h4 className="text-sm font-medium mb-3">Assign Patrolman</h4>
              <select
                className="w-full h-10 px-3 py-2 text-sm bg-background border rounded-md"
                value={formData.assignee}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, assignee: e.target.value }))
                }
              >
                <option value="">Select patrolman (optional)</option>
                <option value="Vijay Patel">Vijay Patel</option>
                <option value="Ravi Kumar">Ravi Kumar</option>
                <option value="Suresh Singh">Suresh Singh</option>
              </select>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Report"
                )}
              </Button>
              <Button type="button" variant="outline" className="flex-1">
                Save Draft
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

export default IncidentNewPage;
