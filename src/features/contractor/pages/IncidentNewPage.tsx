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
import { AlertTriangle, Upload, MapPin } from "lucide-react";

/**
 * New Incident Report page for Contractors
 */
function IncidentNewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Report New Incident"
        description="Submit a new incident report"
      />

      <div className="grid gap-6 md:grid-cols-2">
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
            <div className="space-y-2">
              <Label htmlFor="title">Incident Title</Label>
              <Input
                id="title"
                placeholder="Brief description of the incident"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="location"
                  placeholder="Pipeline section or landmark"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="severity">Severity</Label>
              <select id="severity" className="w-full p-2 border rounded-md">
                <option value="">Select severity</option>
                <option value="high">
                  High - Immediate attention required
                </option>
                <option value="medium">Medium - Needs prompt attention</option>
                <option value="low">Low - Can be scheduled</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                className="w-full p-3 border rounded-md min-h-[150px]"
                placeholder="Detailed description of the incident..."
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
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop files here, or click to browse
              </p>
              <Button variant="outline" size="sm">
                Browse Files
              </Button>
            </div>

            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Assign Patrolman</h4>
              <select className="w-full p-2 border rounded-md">
                <option value="">Select patrolman (optional)</option>
                <option value="1">Vijay Patel</option>
                <option value="2">Ravi Kumar</option>
                <option value="3">Suresh Singh</option>
              </select>
            </div>

            <div className="flex gap-2 pt-4">
              <Button className="flex-1">Submit Report</Button>
              <Button variant="outline">Save Draft</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default IncidentNewPage;
