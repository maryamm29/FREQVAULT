import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalInput } from "@/components/ui/professional-input";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Demo credentials
    if (formData.username === "admin" && formData.password === "admin123") {
      toast({
        title: "Admin Login Successful",
        description: "Welcome to FreqVault Admin Portal!",
      });
      navigate("/admin/dashboard");
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid admin credentials. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary flex items-center justify-center p-8">
      <div className="w-full max-w-lg animate-fade-in-up">
        <div className="text-center mb-12">
          <h1 className="freqvault-logo text-5xl font-bold mb-4">FreqVault</h1>
          <p className="text-muted-foreground font-light">Admin Portal Access</p>
        </div>

        <ProfessionalCard variant="elevated" className="p-12 animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mb-4 shadow-[var(--shadow-glow)]">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold">Administrator Login</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <ProfessionalInput
              label="Username"
              type="text"
              required
              value={formData.username}
              onChange={(e) => handleInputChange("username", e.target.value)}
            />
            
            <ProfessionalInput
              label="Password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />

            <ProfessionalButton type="submit" className="w-full" size="lg">
              Access Admin Portal
            </ProfessionalButton>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate("/")}
              className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
            >
              ← Back to User Portal
            </button>
          </div>

          <div className="mt-6 text-xs text-muted-foreground text-center">
            Demo credentials: <span className="font-mono">admin / admin123</span>
          </div>
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default AdminLogin;