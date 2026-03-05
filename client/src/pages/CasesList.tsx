import React, { useState } from "react";
import { Link } from "wouter";
import { 
  Plus, 
  Filter, 
  Search, 
  MoreHorizontal,
  ArrowUpRight,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Case, Department } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "@/lib/i18n";

export default function CasesList() {
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useTranslation();
  const { data: cases = [] } = useQuery<Case[]>({ queryKey: ["/api/cases"] });
  const { data: departments = [] } = useQuery<Department[]>({ queryKey: ["/api/departments"] });

  const filteredCases = cases.filter(c => {
    const matchDept = departmentFilter === "all" || c.department === departmentFilter;
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        c.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        c.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">{t("Case Management")}</h1>
          <p className="text-muted-foreground">{t("Overview of all active cases across departments.")}</p>
        </div>
        <Link href="/cases/new">
          <Button className="gap-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            {t("Open New Case")}
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder={t("Search by ID, title or applicant...")} 
              className="pl-9" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Review Required">Review Required</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Cases Grid */}
      <div className="rounded-md border bg-card shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/40 font-medium text-sm text-muted-foreground">
          <div className="col-span-4 md:col-span-3">Case Details</div>
          <div className="col-span-3 md:col-span-2">Department</div>
          <div className="hidden md:block col-span-2">Applicant</div>
          <div className="col-span-3 md:col-span-2">Status</div>
          <div className="col-span-2 md:col-span-2">Risk</div>
          <div className="hidden md:block col-span-1"></div>
        </div>
        <div className="divide-y max-h-[600px] overflow-auto">
          {filteredCases.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No cases found matching your filters.
            </div>
          ) : (
            filteredCases.map((c) => (
              <Link key={c.id} href={`/cases/${c.id}`}>
                <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 cursor-pointer transition-colors text-sm group">
                  <div className="col-span-4 md:col-span-3">
                    <div className="font-medium truncate group-hover:text-primary transition-colors">{c.title}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5 flex items-center gap-2">
                       {c.id} 
                       <span className="inline-block w-1 h-1 rounded-full bg-muted-foreground/40"></span>
                       {c.source}
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-2">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="font-normal truncate max-w-full">{c.department}</Badge>
                    </div>
                  </div>
                  <div className="hidden md:block col-span-2 text-muted-foreground font-medium">{c.applicant}</div>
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
                      <div className={`h-2 w-full max-w-[80px] rounded-full bg-secondary overflow-hidden`}>
                        <div 
                          className={`h-full ${c.riskScore > 80 ? 'bg-destructive' : c.riskScore > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${c.riskScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono">{c.riskScore}%</span>
                    </div>
                  </div>
                  <div className="hidden md:block col-span-1 text-right">
                     <Button variant="ghost" size="icon" className="h-8 w-8">
                       <MoreHorizontal className="h-4 w-4" />
                     </Button>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
