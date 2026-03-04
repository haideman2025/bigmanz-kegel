import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Training from "./pages/Training";
import Programs from "./pages/Programs";
import Progress from "./pages/Progress";
import Learn from "./pages/Learn";
import Shop from "./pages/Shop";
import Assessment from "./pages/Assessment";
import AssessmentResult from "./pages/AssessmentResult";
import Settings from "./pages/Settings";
import { ExerciseProvider } from "./contexts/ExerciseContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/assessment" component={Assessment} />
      <Route path="/assessment/result" component={AssessmentResult} />
      <Route path="/training" component={Training} />
      <Route path="/training/:programId" component={Training} />
      <Route path="/programs" component={Programs} />
      <Route path="/progress" component={Progress} />
      <Route path="/learn" component={Learn} />
      <Route path="/shop" component={Shop} />
      <Route path="/settings" component={Settings} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <ExerciseProvider>
            <Toaster />
            {/* Mobile-first wrapper: max 480px centered on desktop */}
            <div className="mx-auto max-w-[480px] min-h-screen relative bg-background shadow-[0_0_80px_oklch(0.72_0.15_195/0.05)]">
              <Router />
            </div>
          </ExerciseProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
