import React from "react";
import { 
  Network, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  Lock,
  Database,
  ShieldAlert,
  Building
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { integrationsList } from "@/lib/mockData";

export default function Integrations() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Data Integrations</h1>
          <p className="text-muted-foreground">Manage connections with other government agencies and public registries.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Sync All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrationsList.map((integration) => (
          <Card key={integration.id} className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-md">
                     {integration.type === 'Identity' && <UsersIcon />}
                     {integration.type === 'Finance' && <Database />}
                     {integration.type === 'Security' && <ShieldAlert />}
                     {integration.type === 'Property' && <Building />}
                  </div>
                  <div>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription className="text-xs">Type: {integration.type}</CardDescription>
                  </div>
                </div>
                <Switch checked={integration.status === 'Connected' || integration.status === 'Authorized'} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant="outline" className={`
                    ${integration.status === 'Connected' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                    ${integration.status === 'Authorized' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
                    ${integration.status === 'Disconnected' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                  `}>
                    {integration.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Sync</span>
                  <span className="font-mono text-xs">{integration.lastSync}</span>
                </div>
                
                <div className="pt-2">
                  <div className="text-xs font-medium mb-1">Access Scope</div>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-[10px] h-5">Read Only</Badge>
                    <Badge variant="secondary" className="text-[10px] h-5">Encrypted</Badge>
                    <Badge variant="secondary" className="text-[10px] h-5">Audit Logged</Badge>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                   <Button size="sm" variant="outline" className="w-full text-xs">Configure</Button>
                   <Button size="sm" variant="ghost" className="w-full text-xs">View Logs</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Integration */}
        <Card className="border-dashed border-2 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-muted/10 transition-colors h-full min-h-[300px]">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Network className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-medium text-lg">Connect New Registry</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-xs">
            Add a secure connection to a federal database, municipal archive, or third-party service.
          </p>
          <Button variant="outline" className="mt-6">Browse Catalog</Button>
        </Card>
      </div>
    </div>
  );
}

function UsersIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}
