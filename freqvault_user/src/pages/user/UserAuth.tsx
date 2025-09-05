import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalInput } from "@/components/ui/professional-input";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { useToast } from "@/hooks/use-toast";

const UserAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  useEffect(() => {
    // Auto-navigate to key generation after 2 seconds
    const timer = setTimeout(() => {
      navigate("/keygen");
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary flex items-center justify-center p-8">
      <div className="w-full max-w-lg animate-fade-in-up">
        <div className="text-center mb-12">
          <h1 className="freqvault-logo text-5xl font-bold mb-4">FreqVault</h1>
          <p className="text-muted-foreground font-light">Two-Factor Authentication</p>
        </div>

        <ProfessionalCard className="p-12 animate-scale-in text-center">
          {/* QR Code Section */}
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto bg-gradient-to-br from-secondary to-muted rounded-2xl flex items-center justify-center mb-6 shadow-[var(--shadow-soft)]">
              <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center">
                <div className="grid grid-cols-8 gap-1">
                  {/* QR Code Pattern */}
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 ${
                        Math.random() > 0.5 ? "bg-foreground" : "bg-white"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Scan this QR code with Microsoft Authenticator
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              Redirecting to key generation...
            </p>
          </div>
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default UserAuth;