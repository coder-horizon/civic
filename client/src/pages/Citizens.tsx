import React from "react";
import { 
  Users, 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  MoreHorizontal,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Citizen } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Citizens() {
  const { data: citizens = [] } = useQuery<Citizen[]>({ queryKey: ["/api/citizens"] });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Citizens Directory</h1>
          <p className="text-muted-foreground">Manage citizen records and view history.</p>
        </div>
        <Button className="gap-2">
          <Users className="h-4 w-4" />
          Add Citizen Record
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name, ID number, or address..." className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {citizens.map((citizen) => (
          <Card key={citizen.id} className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border">
                    <AvatarFallback>{citizen.firstName[0]}{citizen.lastName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{citizen.firstName} {citizen.lastName}</h3>
                    <p className="text-xs text-muted-foreground">{citizen.id}</p>
                  </div>
                </div>
                <Badge variant={citizen.status === "Flagged" ? "destructive" : "outline"}>
                  {citizen.status}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span className="truncate">{citizen.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} />
                  <span>{citizen.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} />
                  <span>{citizen.phone}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" size="sm" className="w-full">
                   <FileText className="mr-2 h-3 w-3" /> History
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
