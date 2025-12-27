import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Login from "@/pages/Login";
import Overview from "@/pages/dashboard/Overview";
import Financials from "@/pages/dashboard/Financials";
import Projects from "@/pages/dashboard/Projects";
import HRAnalytics from "@/pages/dashboard/HRAnalytics";
import Sales from "@/pages/dashboard/Sales";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

// Protected Route Wrapper
function ProtectedRoute({ 
  component: Component, 
  allowedRoles = [] 
}: { 
  component: React.ComponentType<any>, 
  allowedRoles?: string[] 
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/" />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Redirect to="/dashboard" />; // Redirect to general dashboard if unauthorized for specific page
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      
      {/* Dashboard Routes */}
      <Route path="/dashboard">
        <ProtectedRoute component={Overview} />
      </Route>
      
      <Route path="/dashboard/financials">
        <ProtectedRoute component={Financials} allowedRoles={['executive']} />
      </Route>
      
      <Route path="/dashboard/projects">
        <ProtectedRoute component={Projects} allowedRoles={['executive', 'manager']} />
      </Route>
      
      <Route path="/dashboard/hr">
        <ProtectedRoute component={HRAnalytics} allowedRoles={['executive', 'hr']} />
      </Route>
      
      <Route path="/dashboard/sales">
        <ProtectedRoute component={Sales} allowedRoles={['executive', 'sales']} />
      </Route>

      {/* Fallback to 404 */}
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
