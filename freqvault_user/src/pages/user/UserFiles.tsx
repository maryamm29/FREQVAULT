import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ProfessionalCard } from "@/components/ui/professional-card";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { ProfessionalInput } from "@/components/ui/professional-input";
import { useToast } from "@/hooks/use-toast";

interface FileItem {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  hasAccess: boolean;
  isDecrypted: boolean;
  decryptedContent?: string;
}

const UserFiles = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [privateKey, setPrivateKey] = useState("");
  const [authCode, setAuthCode] = useState("");
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);

  // Demo files
  useEffect(() => {
    setFiles([
      {
        id: "1",
        name: "Financial_Report_2024.pdf",
        size: "2.4 MB",
        uploadedBy: "admin@freqvault.com",
        hasAccess: false,
        isDecrypted: false
      },
      {
        id: "2", 
        name: "Security_Guidelines.docx",
        size: "892 KB",
        uploadedBy: "admin@freqvault.com",
        hasAccess: false,
        isDecrypted: false
      },
      {
        id: "3",
        name: "Project_Blueprint.zip",
        size: "15.7 MB", 
        uploadedBy: "admin@freqvault.com",
        hasAccess: false,
        isDecrypted: false
      }
    ]);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && selectedFileId) {
      // Hide decrypted content
      setFiles(prev => prev.map(file => 
        file.id === selectedFileId ? { ...file, isDecrypted: false, decryptedContent: undefined } : file
      ));
      setSelectedFileId(null);
      toast({
        title: "Session Expired",
        description: "Decrypted content has been hidden for security.",
      });
    }
  }, [countdown, selectedFileId, toast]);

  const handleRequestAccess = (fileId: string) => {
    setFiles(prev => prev.map(file => 
      file.id === fileId ? { ...file, hasAccess: true } : file
    ));
    
    toast({
      title: "Request Sent to Admin",
      description: "Your access request has been submitted successfully!",
    });
  };

  const handleDecrypt = (fileId: string) => {
    if (!privateKey || !authCode) {
      toast({
        title: "Authentication Required",
        description: "Please enter both authentication code and private key.",
        variant: "destructive"
      });
      return;
    }

    // Demo decryption
    const decryptedContent = `DECRYPTED FILE CONTENT:

This is a sample decrypted document showing secure content that was encrypted using FreqVault's advanced encryption algorithms.

Document ID: ${fileId}
Encryption Level: AES-256
Timestamp: ${new Date().toISOString()}

CONFIDENTIAL INFORMATION:
- Project details and specifications
- Financial data and projections  
- Security protocols and procedures

This content will auto-hide after 2 minutes for security purposes.`;

    setFiles(prev => prev.map(file => 
      file.id === fileId ? { ...file, isDecrypted: true, decryptedContent } : file
    ));

    setSelectedFileId(fileId);
    setCountdown(120); // 2 minutes
    setPrivateKey("");
    setAuthCode("");

    toast({
      title: "File Decrypted Successfully",
      description: "Content will be hidden after 2 minutes.",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-accent/20 to-secondary">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-border/50 shadow-[var(--shadow-soft)]">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <h1 className="freqvault-logo text-3xl font-bold">FreqVault</h1>
          <div className="flex items-center gap-6">
            <ProfessionalButton variant="outline" onClick={() => navigate("/")}>
              Back to Login
            </ProfessionalButton>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl font-semibold mb-4">Your Files</h2>
          <p className="text-xl text-muted-foreground">Secure files available for access</p>
        </div>

        <div className="space-y-6">
          {files.map((file, index) => (
            <ProfessionalCard 
              key={file.id} 
              className="p-8 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{file.name}</h3>
                    <p className="text-muted-foreground">Size: {file.size} • Uploaded by: {file.uploadedBy}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {!file.hasAccess ? (
                    <ProfessionalButton
                      variant="outline"
                      onClick={() => handleRequestAccess(file.id)}
                    >
                      Request Access
                    </ProfessionalButton>
                  ) : (
                    <>
                      {!file.isDecrypted ? (
                        <div className="flex items-center space-x-4">
                          <div className="w-48">
                            <ProfessionalInput
                              label="Authentication Code"
                              type="text"
                              value={authCode}
                              onChange={(e) => setAuthCode(e.target.value)}
                              placeholder="6-digit code"
                            />
                          </div>
                          <div className="w-48">
                            <ProfessionalInput
                              label="Private Key"
                              type="password"
                              value={privateKey}
                              onChange={(e) => setPrivateKey(e.target.value)}
                              placeholder="Enter private key"
                            />
                          </div>
                          <ProfessionalButton
                            onClick={() => handleDecrypt(file.id)}
                          >
                            Decrypt
                          </ProfessionalButton>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-4">
                          <div className="text-destructive font-mono">
                            Auto-hide in: {formatTime(countdown)}
                          </div>
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-green-600 font-medium">Decrypted</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Decrypted Content */}
              {file.isDecrypted && file.decryptedContent && (
                <div className="mt-8 p-6 bg-accent rounded-xl border border-primary/20 animate-fade-in-up">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-primary">Decrypted Content</h4>
                    <div className="text-sm text-destructive font-mono">
                      {formatTime(countdown)} remaining
                    </div>
                  </div>
                  <pre className="text-sm text-foreground whitespace-pre-wrap font-mono">
                    {file.decryptedContent}
                  </pre>
                </div>
              )}
            </ProfessionalCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserFiles;