import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Upload } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
}

interface UserListProps {
  onSelectUser: (user: User) => void;
}

const mockUsers: User[] = [
  { id: "1", name: "John Smith", email: "john.smith@company.com", status: "active" },
  { id: "2", name: "Sarah Johnson", email: "sarah.johnson@company.com", status: "active" },
  { id: "3", name: "Mike Wilson", email: "mike.wilson@company.com", status: "inactive" },
  { id: "4", name: "Emily Brown", email: "emily.brown@company.com", status: "active" },
  { id: "5", name: "David Lee", email: "david.lee@company.com", status: "active" },
];

export const UserList = ({ onSelectUser }: UserListProps) => {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const handleSelectUser = (user: User) => {
    setSelectedUserId(user.id);
    onSelectUser(user);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-primary">User Management</h2>
        <p className="text-lg text-muted-foreground">Select a user to upload files</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {mockUsers.map((user) => (
          <Card 
            key={user.id} 
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedUserId === user.id 
                ? 'ring-2 ring-primary bg-primary/5' 
                : 'hover:bg-muted/50'
            }`}
            onClick={() => handleSelectUser(user)}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-full">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{user.name}</CardTitle>
                  <CardDescription className="text-sm">{user.email}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </span>
                {selectedUserId === user.id && (
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload File
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};