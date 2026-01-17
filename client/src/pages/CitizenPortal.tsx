import React from "react";
import { Link } from "wouter";
import { 
  Languages, 
  MessageSquare, 
  Mic, 
  FileText, 
  Check, 
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function CitizenPortal() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Citizen Header */}
      <header className="h-16 border-b flex items-center justify-between px-6 md:px-12 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
          <span>MyServices</span>
        </div>
        <div className="flex items-center gap-4">
           <Button variant="ghost" className="gap-2">
             <Languages size={16} />
             <span>English</span>
           </Button>
           <Button variant="outline">Log In</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <Badge className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 border-none mb-4">
             New: Voice Assistant Beta
          </Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
            Government services,<br/>simplified.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Apply for permits, check your benefits, and get answers in real-time. 
            Powered by secure AI to help you faster.
          </p>
          
          <div className="max-w-xl mx-auto mt-8 relative">
            <div className="relative">
              <Input 
                 className="h-14 pl-12 pr-12 rounded-full bg-white text-foreground shadow-lg text-lg border-0" 
                 placeholder="How can we help you today?" 
              />
              <MessageSquare className="absolute left-4 top-4 text-muted-foreground" />
              <div className="absolute right-2 top-2 p-2 bg-accent rounded-full text-accent-foreground cursor-pointer hover:bg-accent/80 transition-colors">
                <ArrowRight size={20} />
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-4 text-sm font-medium text-primary-foreground/70">
               <span className="cursor-pointer hover:text-white transition-colors">Example: "Renew my driver's license"</span>
               <span className="cursor-pointer hover:text-white transition-colors">"Child benefit status"</span>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white blur-3xl"></div>
           <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent blur-3xl"></div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="hover:shadow-lg transition-shadow cursor-pointer border-t-4 border-t-emerald-500">
             <CardContent className="pt-6">
               <div className="mb-4 bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center text-emerald-700">
                 <FileText size={24} />
               </div>
               <h3 className="font-heading font-bold text-lg mb-2">My Applications</h3>
               <p className="text-muted-foreground text-sm mb-4">Track the status of your submitted requests.</p>
               <div className="flex items-center gap-2 text-xs font-medium bg-emerald-50 text-emerald-700 p-2 rounded">
                 <Check size={12} /> 2 Active Cases
               </div>
             </CardContent>
           </Card>

           <Card className="hover:shadow-lg transition-shadow cursor-pointer border-t-4 border-t-blue-500">
             <CardContent className="pt-6">
               <div className="mb-4 bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-700">
                 <Mic size={24} />
               </div>
               <h3 className="font-heading font-bold text-lg mb-2">Voice Assistant</h3>
               <p className="text-muted-foreground text-sm mb-4">Speak to our AI agent to find forms or get help.</p>
               <Button variant="outline" size="sm" className="w-full">Start Speaking</Button>
             </CardContent>
           </Card>

           <Card className="hover:shadow-lg transition-shadow cursor-pointer border-t-4 border-t-purple-500">
             <CardContent className="pt-6">
               <div className="mb-4 bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center text-purple-700">
                 <MessageSquare size={24} />
               </div>
               <h3 className="font-heading font-bold text-lg mb-2">Live Chat</h3>
               <p className="text-muted-foreground text-sm mb-4">Chat with a support officer (Wait time: &lt; 2 mins).</p>
               <Button variant="outline" size="sm" className="w-full">Open Chat</Button>
             </CardContent>
           </Card>
        </div>
      </section>
    </div>
  );
}
