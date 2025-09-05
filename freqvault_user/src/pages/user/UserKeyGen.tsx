
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { useToast } from "@/hooks/use-toast";

const UserKeyGen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [keyPair, setKeyPair] = useState<{publicKey: string, privateKey: string} | null>(null);

  const generateKeyPair = () => {
    // Set both keys to "123" as requested
    const publicKey = "123";
    const privateKey = "123";
    
    setKeyPair({ publicKey, privateKey });
    
    // Store keys for demo
    localStorage.setItem("userKeys", JSON.stringify({ publicKey, privateKey }));
    
    toast({
      title: "Key Pair Generated",
      description: "Your encryption keys have been created successfully!",
    });
  };

  const handleContinue = () => {
    navigate("/files");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary flex items-center justify-center p-8">
      <div className="w-full max-w-4xl animate-fade-in-up">
        <div className="text-center mb-12">
          <h1 className="freqvault-logo text-5xl font-bold mb-4">FreqVault</h1>
          <p className="text-muted-foreground font-light">Generate Your Encryption Keys</p>
        </div>

        <ProfessionalCard className="p-12 animate-scale-in text-center">
          {!keyPair ? (
            <div>
              <div className="mb-8">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mb-6 shadow-[var(--shadow-glow)]">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-semibold mb-4">Security Key Generation</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Generate your unique public and private key pair for secure file encryption. 
                  These keys will be used to ensure your files remain protected during transmission.
                </p>
              </div>

              <ProfessionalButton onClick={generateKeyPair} size="lg" className="px-16">
                Generate Key Pair
              </ProfessionalButton>
            </div>
          ) : (
            <div className="space-y-8 animate-fade-in-up">
              <h2 className="text-2xl font-semibold text-green-600 mb-8">Keys Generated Successfully!</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Public Key */}
                <div className="text-left">
                  <h3 className="text-lg font-semibold mb-4 text-primary">Public Key</h3>
                  <div className="bg-secondary p-6 rounded-xl border border-border">
                    <pre className="text-sm text-foreground break-all whitespace-pre-wrap font-mono">
                      {keyPair.publicKey}
                    </pre>
                  </div>
                </div>

                {/* Private Key */}
                <div className="text-left">
                  <h3 className="text-lg font-semibold mb-4 text-destructive">Private Key</h3>
                  <div className="bg-accent p-6 rounded-xl border border-border">
                    <pre className="text-sm text-foreground break-all whitespace-pre-wrap font-mono">
                      {keyPair.privateKey}
                    </pre>
                  </div>
                  <p className="text-xs text-destructive mt-2">⚠️ Keep your private key secure and never share it</p>
                </div>
              </div>

              <ProfessionalButton onClick={handleContinue} size="lg" className="px-16">
                Continue to File List
              </ProfessionalButton>
            </div>
          )}
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default UserKeyGen;
