import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/ui/navigation";
import { Footer } from "@/components/ui/footer";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import SalesRepDashboard from "@/pages/dashboard/sales-rep";
import ManagerDashboard from "@/pages/dashboard/manager";
import DirectorDashboard from "@/pages/dashboard/director";
import AdminDashboard from "@/pages/dashboard/admin";
import PlanAutomation from "@/pages/plan-automation";
import SalesJourney from "@/pages/sales-journey";
import QuotaOptimization from "@/pages/quota-optimization";
import Governance from "@/pages/governance";
import SimulationEngine from "@/pages/simulation-engine";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <>
      {isAuthenticated && <Navigation />}
      <Switch>
        {isLoading || !isAuthenticated ? (
          <Route path="/" component={Landing} />
        ) : (
          <>
            <Route path="/" component={Home} />
            <Route path="/dashboard/sales-rep" component={SalesRepDashboard} />
            <Route path="/dashboard/manager" component={ManagerDashboard} />
            <Route path="/dashboard/director" component={DirectorDashboard} />
            <Route path="/dashboard/admin" component={AdminDashboard} />
            <Route path="/plan-automation" component={PlanAutomation} />
            <Route path="/sales-journey" component={SalesJourney} />
            <Route path="/quota-optimization" component={QuotaOptimization} />
            <Route path="/governance" component={Governance} />
            <Route path="/simulation-engine" component={SimulationEngine} />
          </>
        )}
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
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
