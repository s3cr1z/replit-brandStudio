import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import IllustratedThemes from "@/pages/IllustratedThemes";
import CarbonGradientDemo from "@/pages/CarbonGradientDemo";
import NotFound from "@/pages/not-found";

// Navigation component
function Navigation() {
  return (
    <nav className="bg-background border-b border-border py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-primary text-white w-8 h-8 rounded-md flex items-center justify-center font-bold">VS</div>
          <span className="font-bold text-lg">Theme Studio</span>
        </div>
        <div className="flex space-x-6">
          <Link href="/">
            <span className="hover:text-primary transition-colors cursor-pointer">Classic View</span>
          </Link>
          <Link href="/illustrated">
            <span className="hover:text-primary transition-colors cursor-pointer">Illustrated Themes</span>
          </Link>
          <Link href="/carbon-gradient/1">
            <span className="hover:text-primary transition-colors cursor-pointer">Carbon Gradients</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Router() {
  return (
    <>
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/theme/:id" component={Home} />
        <Route path="/illustrated" component={IllustratedThemes} />
        <Route path="/carbon-gradient/:id" component={CarbonGradientDemo} />
        <Route component={NotFound} />
      </Switch>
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
