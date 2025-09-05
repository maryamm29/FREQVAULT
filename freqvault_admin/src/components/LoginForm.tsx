import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LoginFormProps {
  onLogin: () => void;
}

export const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (username === "admin" && password === "abc") {
      toast({
        title: "Login Successful",
        description: "Welcome to FreqVault Admin Portal",
      });
      onLogin();
    } else {
      toast({
        title: "Authentication Failed",
        description: "Invalid username or password",
        variant: "destructive",
      });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      
      <Card className="w-full max-w-lg mx-4 shadow-elegant relative z-10 bg-card border border-border">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <div className="relative">
              <Shield className="h-16 w-16 text-primary" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold text-primary">FreqVault Admin</CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            Professional Admin Portal
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="username" className="text-base font-medium text-foreground">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 text-base border-border focus:border-primary transition-all"
                required
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="password" className="text-base font-medium text-foreground">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-base border-border focus:border-primary transition-all"
                required
              />
            </div>
            <Button type="submit" className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Access Portal"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};