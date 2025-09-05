import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Lock, CheckCircle, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CryptoJS from 'crypto-js';

interface User {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
}

interface UserFileUploadProps {
  user: User;
  onBack: () => void;
}

export const UserFileUpload = ({ user, onBack }: UserFileUploadProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [publicKey, setPublicKey] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setIsSuccess(false);
    }
  };

  const handleEncrypt = async () => {
    if (!selectedFile || !publicKey.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select a file and enter the public key",
        variant: "destructive",
      });
      return;
    }

    setIsEncrypting(true);

    try {
      // Simulate encryption process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In a real implementation, you would encrypt the file with the public key
      const fileReader = new FileReader();
      fileReader.onload = async (e) => {
        const fileContent = e.target?.result as string;
        const encrypted = CryptoJS.AES.encrypt(fileContent, publicKey).toString();
        
        // Simulate upload
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setIsSuccess(true);
        toast({
          title: "File Encrypted Successfully",
          description: `File encrypted and uploaded for ${user.name}`,
        });
      };
      fileReader.readAsText(selectedFile);
    } catch (error) {
      toast({
        title: "Encryption Failed",
        description: "There was an error encrypting the file",
        variant: "destructive",
      });
    } finally {
      setIsEncrypting(false);
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setPublicKey("");
    setIsSuccess(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={onBack} className="border-border">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-primary">Upload File</h2>
          <p className="text-lg text-muted-foreground">
            Uploading for: <span className="font-semibold text-foreground">{user.name}</span>
          </p>
        </div>
      </div>

      <Card className="max-w-2xl mx-auto shadow-card">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary/10 rounded-full">
              {isSuccess ? (
                <CheckCircle className="h-12 w-12 text-green-600" />
              ) : (
                <Upload className="h-12 w-12 text-primary" />
              )}
            </div>
          </div>
          <CardTitle className="text-2xl">
            {isSuccess ? "File Uploaded Successfully!" : "Secure File Upload"}
          </CardTitle>
          <CardDescription className="text-base">
            {isSuccess 
              ? "Your file has been encrypted and uploaded securely"
              : "Select a file and provide the user's public key for encryption"
            }
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {!isSuccess ? (
            <>
              <div className="space-y-3">
                <Label htmlFor="file" className="text-base font-medium">
                  Select File
                </Label>
                <Input
                  id="file"
                  type="file"
                  onChange={handleFileChange}
                  className="h-12 text-base cursor-pointer"
                  accept="*/*"
                />
                {selectedFile && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="publicKey" className="text-base font-medium">
                  User's Public Key
                </Label>
                <Input
                  id="publicKey"
                  type="text"
                  placeholder="Enter the user's public key"
                  value={publicKey}
                  onChange={(e) => setPublicKey(e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <Button 
                onClick={handleEncrypt} 
                disabled={!selectedFile || !publicKey.trim() || isEncrypting}
                className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90"
              >
                <Lock className="h-5 w-5 mr-2" />
                {isEncrypting ? "Encrypting..." : "Encrypt & Upload"}
              </Button>
            </>
          ) : (
            <div className="text-center space-y-4">
              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <p className="text-lg font-semibold text-green-800">
                  File encrypted and uploaded successfully!
                </p>
                <p className="text-green-600 mt-2">
                  The file is now securely stored for {user.name}
                </p>
              </div>
              <Button 
                onClick={resetForm}
                className="bg-primary hover:bg-primary/90"
              >
                Upload Another File
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};