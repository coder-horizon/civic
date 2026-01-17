import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Lock } from "lucide-react";
import generatedImage from '@assets/generated_images/abstract_blue_geometric_data_network_background_for_government_tech.png';

export default function Login() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={generatedImage} 
          alt="Secure Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="bg-card/95 backdrop-blur-sm shadow-2xl rounded-lg border border-white/10 p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-2">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-foreground">CivicMind Portal</h1>
            <p className="text-sm text-muted-foreground">Authorized Personnel Access Only</p>
          </div>

          <form className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Government ID
              </label>
              <Input placeholder="ID-12345" className="bg-background" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Password
              </label>
              <Input type="password" placeholder="••••••••" className="bg-background" />
            </div>
            <Link href="/dashboard">
              <Button className="w-full h-10 font-medium text-base mt-2">
                <Lock className="mr-2 h-4 w-4" />
                Authenticate
              </Button>
            </Link>
          </form>

          <div className="pt-4 text-center text-xs text-muted-foreground border-t">
            <p>Protected by GovtKey Secure Login.</p>
            <p>Unauthoried access is a criminal offense.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
