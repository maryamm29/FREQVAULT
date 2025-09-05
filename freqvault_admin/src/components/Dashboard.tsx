import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LogOut, Shield, Users, FileUp, FileCheck } from "lucide-react";
import { UserList } from "./UserList";
import { UserFileUpload } from "./UserFileUpload";
import { RequestsList } from "./RequestsList";

interface DashboardProps {
  onLogout: () => void;
}

interface User {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
}

type View = "users" | "upload" | "requests";

export const Dashboard = ({ onLogout }: DashboardProps) => {
  const [currentView, setCurrentView] = useState<View>("users");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    setCurrentView("upload");
  };

  const handleBackToUsers = () => {
    setCurrentView("users");
    setSelectedUser(null);
  };

  const renderNavButton = (view: View, icon: React.ReactNode, label: string) => (
    <Button
      variant={currentView === view ? "default" : "outline"}
      onClick={() => setCurrentView(view)}
      className={`h-12 px-6 ${
        currentView === view 
          ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
          : "border-border hover:bg-muted"
      }`}
    >
      {icon}
      {label}
    </Button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      
      {/* Header */}
      <header className="border-b border-border bg-card/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="h-12 w-12 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-primary">FreqVault Admin</h1>
                <p className="text-sm text-muted-foreground">Professional Admin Portal</p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout} className="h-12 px-6 border-border">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      {currentView !== "upload" && (
        <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-8 py-4">
            <div className="flex space-x-4">
              {renderNavButton("users", <Users className="h-4 w-4 mr-2" />, "User Management")}
              {renderNavButton("requests", <FileCheck className="h-4 w-4 mr-2" />, "File Requests")}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-8 py-12 relative z-10">
        {currentView === "users" && (
          <UserList onSelectUser={handleSelectUser} />
        )}
        
        {currentView === "upload" && selectedUser && (
          <UserFileUpload user={selectedUser} onBack={handleBackToUsers} />
        )}
        
        {currentView === "requests" && (
          <RequestsList />
        )}
      </main>
    </div>
  );
};