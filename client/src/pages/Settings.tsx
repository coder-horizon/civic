import React, { useState } from "react";
import { 
  Code, 
  Globe, 
  Plus, 
  Trash2, 
  Save, 
  Eye, 
  Share2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Platform configuration, form builder, and administration.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="fields">Custom Fields</TabsTrigger>
          <TabsTrigger value="webforms">Web Forms</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
           <Card>
             <CardHeader>
               <CardTitle>Platform Preferences</CardTitle>
               <CardDescription>Default language and regional settings.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <Label>Default Language</Label>
                     <Select defaultValue="en">
                       <SelectTrigger>
                         <SelectValue placeholder="Select Language" />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="en">English (US)</SelectItem>
                         <SelectItem value="de">German (Standard)</SelectItem>
                         <SelectItem value="fr">French</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                   <div className="space-y-2">
                     <Label>Time Zone</Label>
                     <Select defaultValue="zurich">
                       <SelectTrigger>
                         <SelectValue placeholder="Select Time Zone" />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="zurich">Europe/Zurich</SelectItem>
                         <SelectItem value="london">Europe/London</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                   <div className="space-y-0.5">
                     <Label>Dark Mode Default</Label>
                     <p className="text-xs text-muted-foreground">Enable dark mode for new users by default.</p>
                   </div>
                   <Switch />
                </div>
             </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="fields">
          <CustomFieldsBuilder />
        </TabsContent>

        <TabsContent value="webforms">
          <WebFormsBuilder />
        </TabsContent>

        <TabsContent value="users">
          <Card>
             <CardContent className="p-8 text-center text-muted-foreground">
               User role management and department assignment would go here.
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Sub-component for Custom Fields Builder (Mock)
function CustomFieldsBuilder() {
  const [fields, setFields] = useState([
    { id: 1, label: "Project Budget", type: "number", required: true },
    { id: 2, label: "Environmental Impact Assessment", type: "file", required: false },
  ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Case Schema Configuration</CardTitle>
          <CardDescription>Define custom data fields for specific case types.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-muted/30 p-2 rounded">
               <Label className="font-semibold">Construction Permit</Label>
               <Button size="sm" variant="outline">Edit</Button>
            </div>
            
            <div className="space-y-3 pl-4 border-l-2 border-muted">
              {fields.map((field) => (
                <div key={field.id} className="flex items-center gap-3 p-3 border rounded bg-background">
                   <div className="flex-1">
                     <div className="font-medium text-sm">{field.label}</div>
                     <div className="text-xs text-muted-foreground flex gap-2">
                       <span>{field.type}</span>
                       {field.required && <span className="text-destructive">*Required</span>}
                     </div>
                   </div>
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 size={14} /></Button>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full border-dashed gap-2">
              <Plus size={14} /> Add Field
            </Button>
          </div>
        </CardContent>
        <CardFooter className="justify-end border-t pt-4">
           <Button>Save Schema</Button>
        </CardFooter>
      </Card>

      <Card className="lg:col-span-1 bg-muted/20">
        <CardHeader>
          <CardTitle className="text-sm">Field Types</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
           {['Text', 'Number', 'Date', 'File Upload', 'Checkbox', 'Select Dropdown'].map(type => (
             <div key={type} className="p-2 bg-background border rounded text-sm cursor-grab active:cursor-grabbing hover:border-primary transition-colors">
               {type}
             </div>
           ))}
        </CardContent>
      </Card>
    </div>
  );
}

// Sub-component for Web Forms Builder (Mock)
function WebFormsBuilder() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Public Web Forms</CardTitle>
          <CardDescription>Create embeddable forms for municipal websites.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">Restaurant Inspection Request</h3>
                    <p className="text-xs text-muted-foreground">Last updated: 2 days ago</p>
                  </div>
                  <Badge>Active</Badge>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="w-full gap-2"><Code size={12} /> Embed</Button>
                  <Button size="sm" variant="outline" className="w-full gap-2"><Eye size={12} /> Preview</Button>
                </div>
             </div>

             <div className="border rounded-lg p-4 space-y-3 flex flex-col justify-center items-center text-center border-dashed hover:bg-muted/10 cursor-pointer">
                <Plus className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm font-medium">Create New Form</span>
             </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-950 text-slate-50 font-mono text-xs overflow-hidden">
        <CardHeader className="bg-slate-900 py-2 border-b border-slate-800">
           <div className="flex items-center justify-between">
             <span>Embed Code Preview</span>
             <Button variant="ghost" size="sm" className="h-6 text-slate-400 hover:text-white"><Share2 size={12} /></Button>
           </div>
        </CardHeader>
        <CardContent className="p-4">
           <p className="text-green-400">
             &lt;iframe src="https://civicmind.gov.ch/forms/embed/v2/inspection-request" 
             width="100%" height="600" frameborder="0"&gt;&lt;/iframe&gt;
           </p>
        </CardContent>
      </Card>
    </div>
  );
}
