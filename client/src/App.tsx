import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import CasesList from "@/pages/CasesList";
import NewCase from "@/pages/NewCase";
import CaseView from "@/pages/CaseView";
import Citizens from "@/pages/Citizens";
import Integrations from "@/pages/Integrations";
import Settings from "@/pages/Settings";
import Insights from "@/pages/Insights";
import CitizenPortal from "@/pages/CitizenPortal";
import AppLayout from "@/components/layout/AppLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/login" component={Login} />
      
      {/* Public Citizen Portal */}
      <Route path="/portal" component={CitizenPortal} />
      
      {/* Protected Routes Wrapper */}
      <Route path="/dashboard">
        <AppLayout>
          <Dashboard />
        </AppLayout>
      </Route>
      
      <Route path="/cases">
        <AppLayout>
          <CasesList />
        </AppLayout>
      </Route>
      
      <Route path="/cases/new">
        <AppLayout>
          <NewCase />
        </AppLayout>
      </Route>

      <Route path="/cases/:id">
        <AppLayout>
          <CaseView />
        </AppLayout>
      </Route>
      
      <Route path="/citizens">
        <AppLayout>
          <Citizens />
        </AppLayout>
      </Route>

      <Route path="/integrations">
        <AppLayout>
          <Integrations />
        </AppLayout>
      </Route>

      <Route path="/insights">
        <AppLayout>
          <Insights />
        </AppLayout>
      </Route>

      <Route path="/settings">
        <AppLayout>
          <Settings />
        </AppLayout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
