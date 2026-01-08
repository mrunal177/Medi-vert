import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Learn from "@/pages/Learn";
import Map from "@/pages/Map";
import Community from "@/pages/Community";
import Contribute from "@/pages/Contribute";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/learn" component={Learn} />
      <Route path="/map" component={Map} />
      <Route path="/community" component={Community} />
      <Route path="/contribute" component={Contribute} />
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
