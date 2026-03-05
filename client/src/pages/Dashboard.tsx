import React from "react";
import { Link } from "wouter";
import { 
  ArrowUpRight, 
  Users, 
  FileText, 
  AlertTriangle, 
  CheckCircle2,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { recentActivities } from "@/lib/mockData";
import type { Case } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', cases: 12 },
  { name: 'Tue', cases: 19 },
  { name: 'Wed', cases: 15 },
  { name: 'Thu', cases: 22 },
  { name: 'Fri', cases: 28 },
  { name: 'Sat', cases: 8 },
  { name: 'Sun', cases: 5 },
];

export default function Dashboard() {
  const { data: cases = [] } = useQuery<Case[]>({ queryKey: ["/api/cases"] });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of case processing and system status.</p>
        </div>
        <Button className="gap-2">
          <ArrowUpRight className="h-4 w-4" />
          New Case
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-emerald-600 font-medium">+12%</span> from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">342</div>
            <p className="text-xs text-muted-foreground mt-1">
              Avg time: 4.2 days
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Action Required</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-1">
              8 high priority
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">AI Auto-Resolved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">856</div>
            <p className="text-xs text-muted-foreground mt-1">
              67% automation rate
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Case Inflow</CardTitle>
            <CardDescription>Number of new cases received over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: 'var(--radius)' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="cases" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorCases)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex gap-3 items-start pb-4 border-b last:border-0 border-border/50">
                  <div className={`mt-1 h-2 w-2 rounded-full ${activity.type === 'system' ? 'bg-accent animate-pulse' : 'bg-primary'}`} />
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground/80">{activity.user}</span> • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" size="sm">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Cases List */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Priority Cases</CardTitle>
          <CardDescription>Cases requiring immediate attention.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/40 font-medium text-sm text-muted-foreground">
              <div className="col-span-4 md:col-span-3">Title</div>
              <div className="col-span-3 md:col-span-2">Type</div>
              <div className="hidden md:block col-span-2">Applicant</div>
              <div className="col-span-3 md:col-span-2">Status</div>
              <div className="col-span-2 md:col-span-2">Risk</div>
              <div className="hidden md:block col-span-1"></div>
            </div>
            <div className="divide-y">
              {cases.map((c) => (
                <Link key={c.id} href={`/cases/${c.id}`}>
                  <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 cursor-pointer transition-colors text-sm">
                    <div className="col-span-4 md:col-span-3 font-medium truncate">
                      {c.title}
                      <div className="text-xs text-muted-foreground font-normal">{c.id}</div>
                    </div>
                    <div className="col-span-3 md:col-span-2">
                      <Badge variant="outline" className="font-normal">{c.type}</Badge>
                    </div>
                    <div className="hidden md:block col-span-2 text-muted-foreground">{c.applicant}</div>
                    <div className="col-span-3 md:col-span-2">
                      <Badge 
                        variant={c.status === 'Review Required' ? 'destructive' : c.status === 'Processing' ? 'secondary' : 'default'}
                        className="font-normal"
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <div className="col-span-2 md:col-span-2">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-full rounded-full bg-secondary overflow-hidden`}>
                          <div 
                            className={`h-full ${c.riskScore > 80 ? 'bg-destructive' : c.riskScore > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${c.riskScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono">{c.riskScore}%</span>
                      </div>
                    </div>
                    <div className="hidden md:block col-span-1 text-right">
                       <ArrowUpRight className="h-4 w-4 ml-auto text-muted-foreground" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
