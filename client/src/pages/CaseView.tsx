import React, { useState } from "react";
import { useRoute } from "wouter";
import type { Case } from "@shared/schema";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  ArrowLeft, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquare, 
  History,
  BrainCircuit,
  Scale,
  BookOpen,
  Eye,
  Download,
  Users,
  Clock,
  ArrowUpRight,
  Send,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function CaseView() {
  const [match, params] = useRoute("/cases/:id");
  const caseId = params?.id;
  const { data: caseData, isLoading } = useQuery<Case>({
    queryKey: ["/api/cases", caseId],
    enabled: !!caseId,
  });
  const { toast } = useToast();
  const qc = useQueryClient();
  const [aiLoading, setAiLoading] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [assignTo, setAssignTo] = useState("");

  const updateMutation = useMutation<Case, Error, { status?: string; assignedTo?: string | null; priority?: string }>({
    mutationFn: async (updates) => {
      const res = await apiRequest("PATCH", `/api/cases/${caseId}`, updates);
      return res.json();
    },
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: ["/api/cases", caseId] });
      qc.invalidateQueries({ queryKey: ["/api/cases"] });
      return updated;
    },
    onError: (err) => {
      toast({ title: "Update failed", description: err.message, variant: "destructive" });
    },
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Loading case...</div>;
  }

  if (!caseData) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Case not found.</div>;
  }

  const handleApprove = () => {
    updateMutation.mutate({ status: "Approved" }, {
      onSuccess: () => {
        toast({
          title: "Case Approved",
          description: `${caseData.title} has been approved. Notification sent to ${caseData.applicant}.`,
        });
      },
    });
  };

  const handleReject = () => {
    updateMutation.mutate({ status: "Rejected" }, {
      onSuccess: () => {
        toast({
          title: "Case Rejected",
          description: `${caseData.title} has been rejected.`,
        });
      },
    });
  };

  const handleReassign = () => {
    if (!assignTo.trim()) return;
    updateMutation.mutate({ assignedTo: assignTo.trim(), status: "Processing" }, {
      onSuccess: () => {
        toast({
          title: "Case Reassigned",
          description: `${caseData.id} assigned to ${assignTo.trim()}.`,
        });
        setAssignTo("");
      },
    });
  };

  const handleRequestInfo = () => {
    updateMutation.mutate({ status: "Review Required" }, {
      onSuccess: () => {
        toast({
          title: "Information Requested",
          description: `Case set to Review Required. Email sent to ${caseData.applicant}.`,
        });
      },
    });
  };

  const handleAiQuery = () => {
    if (!aiQuery) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiLoading(false);
      setAiQuery("");
      toast({
        title: "AI Response",
        description: "Based on the canton regulations, this case meets 95% of the criteria. Manual review of the site plan is the only pending item.",
      });
    }, 1500);
  };

  const handleInspectPlan = () => {
    window.open("/assets/generated_images/abstract_blue_geometric_data_network_background_for_government_tech.png", "_blank");
    toast({
      title: "Opening Document",
      description: "Opening site plan in new viewer window...",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <Button variant="outline" size="icon" className="mt-1" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-heading font-bold text-foreground">{caseData.title}</h1>
              <Badge variant="outline" className="text-xs">{caseData.id}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Users size={14} /> {caseData.applicant}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> Submitted {caseData.submittedAt}</span>
              <Badge variant={caseData.priority === 'Critical' ? 'destructive' : 'secondary'} className="h-5 text-[10px]">
                {caseData.priority} Priority
              </Badge>
              <Badge variant={caseData.status === 'Approved' ? 'default' : caseData.status === 'Rejected' ? 'destructive' : 'secondary'} className="h-5 text-[10px]">
                {caseData.status}
              </Badge>
              {caseData.assignedTo && (
                <span className="text-xs">Assigned to {caseData.assignedTo}</span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex items-center gap-2 mr-2">
             <Input
               className="h-9 w-[160px] text-sm"
               placeholder="Assign to..."
               value={assignTo}
               onChange={(e) => setAssignTo(e.target.value)}
               onKeyDown={(e) => e.key === "Enter" && handleReassign()}
             />
             <Button variant="outline" size="sm" onClick={handleReassign} disabled={!assignTo.trim() || updateMutation.isPending}>
               Assign
             </Button>
           </div>
           <Button variant="outline" onClick={handleRequestInfo} disabled={updateMutation.isPending}>Request Info</Button>
           <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10" onClick={handleReject} disabled={updateMutation.isPending || caseData.status === "Rejected"}>
             Reject
           </Button>
           <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleApprove} disabled={updateMutation.isPending || caseData.status === "Approved"}>
             {updateMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
             Approve
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        
        {/* Left Column: Documents & Details */}
        <div className="lg:col-span-2 flex flex-col gap-6 h-full overflow-hidden">
          <Card className="flex-1 overflow-hidden flex flex-col shadow-sm border-t-4 border-t-primary">
            <Tabs defaultValue="overview" className="flex-1 flex flex-col">
              <div className="px-6 pt-6 pb-2 border-b">
                <TabsList className="w-full justify-start bg-transparent p-0 gap-6">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">Overview</TabsTrigger>
                  <TabsTrigger value="documents" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">Documents (4)</TabsTrigger>
                  <TabsTrigger value="history" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">Timeline</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="overview" className="flex-1 overflow-auto p-6 space-y-8">
                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Application Summary</h3>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                    <div>
                      <span className="text-muted-foreground block mb-1">Full Name</span>
                      <span className="font-medium">{caseData.applicant}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-1">Date of Birth</span>
                      <span className="font-medium">12.04.1985</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-1">Citizenship</span>
                      <span className="font-medium">Swiss</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-1">Address</span>
                      <span className="font-medium">Bahnhofstrasse 45, 8001 Zürich</span>
                    </div>
                    <div className="col-span-2">
                       <span className="text-muted-foreground block mb-1">Description</span>
                       <p className="leading-relaxed">
                         Request for permit extension for restaurant outdoor seating area (24m²). 
                         Includes noise reduction plan and updated hygiene concept.
                       </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                   <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Linked Registries</h3>
                   <div className="space-y-3">
                     <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                       <div className="flex items-center gap-3">
                         <div className="bg-emerald-100 p-2 rounded text-emerald-700">
                           <CheckCircle2 size={16} />
                         </div>
                         <div>
                           <div className="font-medium text-sm">Commercial Registry</div>
                           <div className="text-xs text-muted-foreground">Company Active • UID CHE-123.456.789</div>
                         </div>
                       </div>
                       <Button variant="ghost" size="sm" className="h-7 text-xs">View Record</Button>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
                       <div className="flex items-center gap-3">
                         <div className="bg-emerald-100 p-2 rounded text-emerald-700">
                           <CheckCircle2 size={16} />
                         </div>
                         <div>
                           <div className="font-medium text-sm">Tax Authority</div>
                           <div className="text-xs text-muted-foreground">No outstanding debts</div>
                         </div>
                       </div>
                       <Button variant="ghost" size="sm" className="h-7 text-xs">View Record</Button>
                     </div>
                   </div>
                </section>
              </TabsContent>

              <TabsContent value="documents" className="flex-1 p-6">
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors group cursor-pointer" onClick={() => toast({description: "Downloading document..."})}>
                      <div className="flex items-start justify-between mb-3">
                         <FileText className="h-8 w-8 text-primary/60" />
                         <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                           <Download className="h-4 w-4" />
                         </Button>
                      </div>
                      <div className="font-medium text-sm truncate">Document_Reference_{i}.pdf</div>
                      <div className="text-xs text-muted-foreground mt-1">Uploaded 2 days ago • 1.4 MB</div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="history" className="flex-1 p-6">
                 <div className="space-y-6 pl-2 border-l-2 border-muted ml-2">
                    <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-background"></div>
                       <div className="text-sm font-medium">Case Assigned</div>
                       <div className="text-xs text-muted-foreground">Officer Mueller assigned to case</div>
                       <div className="text-[10px] text-muted-foreground mt-1">Today, 09:42 AM</div>
                    </div>
                    <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-muted border-4 border-background"></div>
                       <div className="text-sm font-medium">Document Uploaded</div>
                       <div className="text-xs text-muted-foreground">Noise reduction plan v2.pdf uploaded via portal</div>
                       <div className="text-[10px] text-muted-foreground mt-1">Yesterday, 14:20 PM</div>
                    </div>
                    <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-muted border-4 border-background"></div>
                       <div className="text-sm font-medium">Case Created</div>
                       <div className="text-xs text-muted-foreground">Submitted by Applicant</div>
                       <div className="text-[10px] text-muted-foreground mt-1">10 May, 10:00 AM</div>
                    </div>
                 </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Right Column: AI Assistant */}
        <div className="lg:col-span-1 h-full overflow-hidden flex flex-col gap-4">
          
          {/* Risk Score Card */}
          <Card className={`border-none shadow-md ${
             caseData.riskScore > 50 ? 'bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/30 dark:to-card' : 'bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/30 dark:to-card'
          }`}>
             <CardHeader className="pb-2">
               <div className="flex items-center justify-between">
                 <CardTitle className="text-sm font-medium flex items-center gap-2">
                   <BrainCircuit className="h-4 w-4 text-primary" />
                   AI Risk Assessment
                 </CardTitle>
                 <Badge variant="outline" className="bg-background/50 backdrop-blur">v2.4 Model</Badge>
               </div>
             </CardHeader>
             <CardContent>
                <div className="flex items-end justify-between mb-2">
                   <div className="text-3xl font-bold font-mono">{caseData.riskScore}/100</div>
                   <div className={`font-medium mb-1 ${caseData.riskScore > 50 ? 'text-amber-600' : 'text-emerald-600'}`}>
                     {caseData.riskScore > 50 ? 'Review Required' : 'Low Risk'}
                   </div>
                </div>
                <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden">
                   <div className={`h-full ${caseData.riskScore > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{width: `${caseData.riskScore}%`}}></div>
                </div>
             </CardContent>
          </Card>

          {/* AI Insights Panel */}
          <Card className="flex-1 flex flex-col shadow-sm overflow-hidden border-t-4 border-t-accent">
            <CardHeader className="bg-muted/10 pb-3">
               <CardTitle className="text-sm font-medium flex items-center gap-2">
                 <Scale className="h-4 w-4 text-accent-foreground" />
                 Policy Analysis
               </CardTitle>
               <CardDescription className="text-xs">Based on Canton Building Law Art. 45</CardDescription>
            </CardHeader>
            <ScrollArea className="flex-1 p-4">
               <div className="space-y-4">
                 
                 {/* Recommendation 1 */}
                 <div className="space-y-2">
                   <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                     <CheckCircle2 size={16} />
                     <span>Compliant: Noise Levels</span>
                   </div>
                   <p className="text-xs text-muted-foreground leading-relaxed pl-6 border-l-2 border-emerald-100 dark:border-emerald-900 ml-2">
                     Proposed noise reduction measures (triple glazing) meet the requirements for Zone B residential areas.
                   </p>
                 </div>

                 {/* Recommendation 2 */}
                 <div className="space-y-2">
                   <div className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400">
                     <AlertTriangle size={16} />
                     <span>Flag: Space Utilization</span>
                   </div>
                   <p className="text-xs text-muted-foreground leading-relaxed pl-6 border-l-2 border-amber-100 dark:border-amber-900 ml-2">
                     The requested 24m² extension is at the upper limit (25m²) for simplified procedure. Manual verification of site plan recommended.
                   </p>
                   <div className="pl-6 ml-2">
                     <Button variant="outline" size="sm" className="h-6 text-[10px] gap-1" onClick={handleInspectPlan}>
                       <Eye size={10} /> Inspect Plan
                     </Button>
                   </div>
                 </div>

                 {/* Recommendation 3 */}
                 <div className="space-y-2">
                   <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                     <BookOpen size={16} />
                     <span>Relevant Precedent</span>
                   </div>
                   <div className="pl-6 ml-2 bg-blue-50/50 dark:bg-blue-900/20 p-2 rounded text-xs text-muted-foreground">
                     Similar case 2023-441 was approved under condition of 22:00 closing time.
                   </div>
                 </div>

               </div>
            </ScrollArea>
            <div className="p-3 border-t bg-muted/20">
               <div className="flex gap-2">
                 <Input 
                    className="h-8 text-xs bg-background" 
                    placeholder="Ask AI about this case..." 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()}
                 />
                 <Button size="icon" className="h-8 w-8 shrink-0" onClick={handleAiQuery} disabled={aiLoading}>
                   {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                 </Button>
               </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
