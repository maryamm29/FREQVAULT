import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalInput } from "@/components/ui/professional-input";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { useToast } from "@/hooks/use-toast";

const UserSignup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store user data in localStorage for demo
    localStorage.setItem("user", JSON.stringify(formData));
    localStorage.setItem("isNewUser", "true");
    
    toast({
      title: "Account Created Successfully",
      description: "Welcome to FreqVault!",
    });
    
    navigate("/auth");
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary flex items-center justify-center p-8">
      <div className="w-full max-w-lg animate-fade-in-up">
        <div className="text-center mb-12">
          <h1 className="freqvault-logo text-5xl font-bold mb-4">FreqVault</h1>
          <p className="text-muted-foreground font-light">Create your secure account</p>
        </div>

        <ProfessionalCard className="p-12 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <ProfessionalInput
                label="First Name"
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
              />
              <ProfessionalInput
                label="Last Name"
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
              />
            </div>
            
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
              Create Account
            </ProfessionalButton>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate("/user/login")}
              className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
            >
              Already have an account? Sign in
            </button>
          </div>
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default UserSignup;