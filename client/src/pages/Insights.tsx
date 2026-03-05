import React from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Department } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "@/lib/i18n";

const performanceData = [
  { name: 'Mon', completed: 12, incoming: 15 },
  { name: 'Tue', completed: 19, incoming: 22 },
  { name: 'Wed', completed: 15, incoming: 18 },
  { name: 'Thu', completed: 25, incoming: 24 },
  { name: 'Fri', completed: 32, incoming: 30 },
  { name: 'Sat', completed: 10, incoming: 8 },
  { name: 'Sun', completed: 5, incoming: 6 },
];

const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#f97316', '#ef4444'];

export default function Insights() {
  const { t } = useTranslation();
  const { data: departments = [] } = useQuery<Department[]>({ queryKey: ["/api/departments"] });
  const departmentData = departments.map(d => ({ name: d.name, value: d.caseCount }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">{t("System Insights")}</h1>
        <p className="text-muted-foreground">{t("Real-time analytics on case processing and efficiency.")}</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="departments">Department Performance</TabsTrigger>
          <TabsTrigger value="ai">AI Accuracy</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("Case Velocity")}</CardTitle>
                <CardDescription>{t("Incoming vs Completed cases over the last 7 days.")}</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: 'var(--radius)' }}
                    />
                    <Bar dataKey="incoming" name="Incoming" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" name="Resolved" fill="hsl(var(--accent-foreground))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("Workload by Department")}</CardTitle>
                <CardDescription>{t("Current distribution of active cases.")}</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                       contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: 'var(--radius)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="departments">
           <Card>
             <CardContent className="p-8 text-center text-muted-foreground">
               Detailed department metrics dashboard placeholder.
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
