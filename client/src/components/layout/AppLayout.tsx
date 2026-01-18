import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Files, 
  Users, 
  Settings, 
  Bell, 
  Search, 
  ShieldCheck,
  Menu,
  LogOut,
  BrainCircuit,
  Network,
  Languages,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTranslation } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { t, setLanguage, language } = useTranslation();
  const { toast } = useToast();

  const sidebarLinks = [
    { icon: LayoutDashboard, label: t("Dashboard"), href: "/dashboard" },
    { icon: Files, label: t("Cases"), href: "/cases" },
    { icon: Users, label: t("Citizens"), href: "/citizens" },
    { icon: BrainCircuit, label: t("Insights"), href: "/insights" },
    { icon: Network, label: t("Integrations"), href: "/integrations" },
    { icon: Settings, label: t("Settings"), href: "/settings" },
  ];

  // Helper to check active state
  const isActive = (path: string) => {
    if (path === '/dashboard' && location === '/dashboard') return true;
    if (path !== '/dashboard' && location.startsWith(path)) return true;
    return false;
  };

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been securely logged out of the system.",
    });
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
          <ShieldCheck className="h-6 w-6" />
          <span>CivicMind</span>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <div className="p-6 border-b">
              <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
                <ShieldCheck className="h-6 w-6" />
                <span>CivicMind</span>
              </div>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              {sidebarLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    isActive(link.href)
                      ? "bg-primary/10 text-primary font-medium" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}>
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </div>
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border text-sidebar-foreground">
        <div className="p-6 border-b border-sidebar-border">
          <Link href="/dashboard">
            <div className="flex items-center gap-2 font-heading font-bold text-xl text-sidebar-primary cursor-pointer hover:opacity-90">
              <ShieldCheck className="h-6 w-6" />
              <span>CivicMind</span>
            </div>
          </Link>
          <div className="text-xs text-muted-foreground mt-1">Government OS v2.1</div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {sidebarLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors cursor-pointer ${
                isActive(link.href)
                  ? "bg-sidebar-accent text-sidebar-primary font-medium border-l-2 border-sidebar-primary" 
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}>
                <link.icon className="h-5 w-5" />
                {link.label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2">
            <Avatar className="h-8 w-8 border border-sidebar-border">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate text-sidebar-foreground">Jane Doe</p>
              <p className="text-xs text-muted-foreground truncate">Senior Case Officer</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-muted-foreground hover:text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={t("Search cases, citizens, or policies...")}
              className="w-full bg-muted/50 border-none rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          
          <div className="flex items-center gap-4 ml-auto md:ml-0">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  <span>{language}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("EN")}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("DE")}>Deutsch</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("FR")}>Français</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("MK")}>Македонски</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-destructive rounded-full border-2 border-card"></span>
            </Button>
            <div className="h-6 w-px bg-border mx-2"></div>
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-medium">Zurich Canton</p>
                <p className="text-[10px] text-muted-foreground">Social Services Dept.</p>
              </div>
              <Avatar className="h-8 w-8">
                <AvatarFallback>ZC</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-muted/30 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
