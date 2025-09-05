
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalInput } from "@/components/ui/professional-input";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { useToast } from "@/hooks/use-toast";

const UserLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUser = localStorage.getItem("user");
    
    // Demo credentials: abc@gmail.com/abc or abc/abc
    if ((formData.email === "abc@gmail.com" && formData.password === "abc") ||
        (formData.email === "abc" && formData.password === "abc")) {
      localStorage.removeItem("isNewUser");
      toast({
        title: "Login Successful", 
        description: "Welcome back to FreqVault!",
      });
      navigate("/auth");
      return;
    }
    
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === formData.email && user.password === formData.password) {
        localStorage.removeItem("isNewUser");
        toast({
          title: "Login Successful",
          description: "Welcome back to FreqVault!",
        });
        navigate("/auth");
        return;
      }
    }
    
    toast({
      title: "Login Failed",
      description: "Invalid credentials. Please try again.",
      variant: "destructive"
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary flex items-center justify-center p-8">
      <div className="w-full max-w-lg animate-fade-in-up">
        <div className="text-center mb-12">
          <h1 className="freqvault-logo text-5xl font-bold mb-4">FreqVault</h1>
          <p className="text-muted-foreground font-light">Sign in to your account</p>
        </div>

        <ProfessionalCard className="p-12 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-8">
            <ProfessionalInput
              label="Email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
            
            <ProfessionalInput
              label="Password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />

            <ProfessionalButton type="submit" className="w-full" size="lg">
              Sign In
            </ProfessionalButton>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate("/signup")}
              className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
            >
              Don't have an account? Sign up
            </button>
          </div>

          <div className="mt-6 text-xs text-muted-foreground text-center">
            Demo credentials: <span className="font-mono">abc@gmail.com / abc</span>
          </div>
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default UserLogin;
