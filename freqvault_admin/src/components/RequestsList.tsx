import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FileRequest {
  id: string;
  fileName: string;
  userName: string;
  userEmail: string;
  requestDate: string;
  status: "pending" | "approved" | "rejected";
  fileSize: string;
  description: string;
}

const mockRequests: FileRequest[] = [
  {
    id: "1",
    fileName: "flight_data_jan_2024.csv",
    userName: "John Smith",
    userEmail: "john.smith@company.com",
    requestDate: "2024-01-15",
    status: "pending",
    fileSize: "2.4 MB",
    description: "Monthly flight data analysis"
  },
  {
    id: "2",
    fileName: "security_report.pdf",
    userName: "Sarah Johnson",
    userEmail: "sarah.johnson@company.com",
    requestDate: "2024-01-14",
    status: "pending",
    fileSize: "856 KB",
    description: "Security compliance report"
  },
  {
    id: "3",
    fileName: "maintenance_logs.xlsx",
    userName: "Mike Wilson",
    userEmail: "mike.wilson@company.com",
    requestDate: "2024-01-13",
    status: "approved",
    fileSize: "1.2 MB",
    description: "Aircraft maintenance logs"
  },
  {
    id: "4",
    fileName: "training_materials.zip",
    userName: "Emily Brown",
    userEmail: "emily.brown@company.com",
    requestDate: "2024-01-12",
    status: "pending",
    fileSize: "5.8 MB",
    description: "Pilot training materials"
  },
];

export const RequestsList = () => {
  const [requests, setRequests] = useState<FileRequest[]>(mockRequests);
  const { toast } = useToast();

  const handleApprove = (requestId: string) => {
    setRequests(prev => 
      prev.map(req => 
        req.id === requestId 
          ? { ...req, status: "approved" as const }
          : req
      )
    );
    
    const request = requests.find(r => r.id === requestId);
    toast({
      title: "Request Approved",
      description: `File access approved for ${request?.userName}`,
    });
  };

  const handleReject = (requestId: string) => {
    setRequests(prev => 
      prev.map(req => 
        req.id === requestId 
          ? { ...req, status: "rejected" as const }
          : req
      )
    );
    
    const request = requests.find(r => r.id === requestId);
    toast({
      title: "Request Rejected",
      description: `File access rejected for ${request?.userName}`,
      variant: "destructive",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  const pendingRequests = requests.filter(req => req.status === "pending");
  const processedRequests = requests.filter(req => req.status !== "pending");

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-primary">File Access Requests</h2>
        <p className="text-lg text-muted-foreground">
          Manage user file access requests
        </p>
      </div>

      {/* Pending Requests */}
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <Clock className="h-6 w-6 text-yellow-600" />
          <h3 className="text-2xl font-semibold text-foreground">
            Pending Requests ({pendingRequests.length})
          </h3>
        </div>
        
        <div className="grid gap-6">
          {pendingRequests.map((request) => (
            <Card key={request.id} className="shadow-card border border-border">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{request.fileName}</CardTitle>
                      <CardDescription className="text-base">
                        Requested by: <span className="font-semibold">{request.userName}</span> ({request.userEmail})
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(request.status)} flex items-center space-x-1`}>
                    {getStatusIcon(request.status)}
                    <span className="capitalize">{request.status}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">File Size:</span>
                      <p className="text-foreground">{request.fileSize}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Request Date:</span>
                      <p className="text-foreground">{new Date(request.requestDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Description:</span>
                      <p className="text-foreground">{request.description}</p>
                    </div>
                  </div>
                  
                  {request.status === "pending" && (
                    <div className="flex space-x-3 pt-4">
                      <Button 
                        onClick={() => handleApprove(request.id)}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button 
                        onClick={() => handleReject(request.id)}
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Processed Requests */}
      {processedRequests.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <h3 className="text-2xl font-semibold text-foreground">
              Processed Requests ({processedRequests.length})
            </h3>
          </div>
          
          <div className="grid gap-4">
            {processedRequests.map((request) => (
              <Card key={request.id} className="shadow-sm border border-border bg-muted/30">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{request.fileName}</p>
                        <p className="text-sm text-muted-foreground">{request.userName}</p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(request.status)} flex items-center space-x-1`}>
                      {getStatusIcon(request.status)}
                      <span className="capitalize">{request.status}</span>
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};