import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Redirect } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthGate } from "./components/AuthGate";
import DailyPath from "./pages/DailyPath";
import Home from "./pages/Home";
import Training from "./pages/Training";
import Programs from "./pages/Programs";
import Progress from "./pages/Progress";
import Academy from "./pages/Academy";
import CourseDetail from "./pages/CourseDetail";
import LessonViewer from "./pages/LessonViewer";
import Shop from "./pages/Shop";
import Assessment from "./pages/Assessment";
import AssessmentResult from "./pages/AssessmentResult";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";
import StretchAssessment from "./pages/StretchAssessment";
import StretchDashboard from "./pages/StretchDashboard";
import StretchSession from "./pages/StretchSession";
import StretchUpgrade from "./pages/StretchUpgrade";
import MeditationHub from "./pages/MeditationHub";
import MeditationProgram from "./pages/MeditationProgram";
import MeditationSession from "./pages/MeditationSession";
import Journal from "./pages/Journal";
import ChallengesHub from "./pages/ChallengesHub";
import ChallengeDetail from "./pages/ChallengeDetail";
import RoutinesHub from "./pages/RoutinesHub";
import HabitCalendar from "./pages/HabitCalendar";
import PersonalizedRoute from "./pages/PersonalizedRoute";
import { isGuidedFlowComplete } from "./pages/PersonalizedRoute";
import League from "./pages/League";
import StreakPage from "./pages/StreakPage";
import AudioControls from "./components/AudioControls";
import CoachChat from "./components/CoachChat";
import { ExerciseProvider } from "./contexts/ExerciseContext";
import { hasCompletedAssessment } from "./pages/Assessment";

/** Wrap a component with AuthGate for protected routes */
function withAuth(Component: React.ComponentType<any>) {
  return function ProtectedRoute(props: any) {
    return (
      <AuthGate>
        <Component {...props} />
      </AuthGate>
    );
  };
}

/**
 * Landing Route Logic (Duolingo-style):
 * 1. No quiz → /assessment (onboarding quiz first)
 * 2. Quiz done, no guided flow → /my-journey (personalized path setup)
 * 3. All done → DailyPath (main Duolingo-style daily activity screen)
 */
function LandingRoute() {
  const quizDone = hasCompletedAssessment();

  if (!quizDone) {
    return <Redirect to="/assessment" />;
  }

  if (!isGuidedFlowComplete()) {
    return <Redirect to="/my-journey" />;
  }

  // Main screen: Duolingo-style Daily Path
  const AuthDailyPath = withAuth(DailyPath);
  return <AuthDailyPath />;
}

function Router() {
  return (
    <Switch>
      {/* LANDING: Quiz → Guided Flow → Daily Path */}
      <Route path="/" component={LandingRoute} />

      {/* PUBLIC routes - no auth needed */}
      <Route path="/assessment" component={Assessment} />
      <Route path="/assessment/result" component={AssessmentResult} />
      <Route path="/my-journey" component={PersonalizedRoute} />

      {/* MAIN TABS (Duolingo-style) */}
      <Route path="/home" component={withAuth(Home)} />
      <Route path="/programs" component={withAuth(Programs)} />
      <Route path="/league" component={withAuth(League)} />
      <Route path="/streak" component={withAuth(StreakPage)} />

      {/* TRAINING routes */}
      <Route path="/training" component={withAuth(Training)} />
      <Route path="/training/:programId" component={withAuth(Training)} />
      <Route path="/progress" component={withAuth(Progress)} />
      
      {/* ACADEMY routes */}
      <Route path="/learn" component={withAuth(Academy)} />
      <Route path="/academy/course/:courseId" component={withAuth(CourseDetail)} />
      <Route path="/academy/lesson/:lessonId" component={withAuth(LessonViewer)} />
      
      <Route path="/shop" component={withAuth(Shop)} />
      
      {/* STRETCHING routes */}
      <Route path="/stretch/assessment" component={StretchAssessment} />
      <Route path="/stretch" component={withAuth(StretchDashboard)} />
      <Route path="/stretch/session/:programId/:day" component={withAuth(StretchSession)} />
      <Route path="/stretch/upgrade" component={withAuth(StretchUpgrade)} />
      
      {/* MEDITATION routes */}
      <Route path="/meditation" component={withAuth(MeditationHub)} />
      <Route path="/meditation/:programId" component={withAuth(MeditationProgram)} />
      <Route path="/meditation/session/:sessionId" component={withAuth(MeditationSession)} />
      
      {/* JOURNAL route */}
      <Route path="/journal" component={withAuth(Journal)} />
      
      {/* CHALLENGES routes */}
      <Route path="/challenges" component={withAuth(ChallengesHub)} />
      <Route path="/challenges/:challengeId" component={withAuth(ChallengeDetail)} />
      
      {/* ROUTINES route */}
      <Route path="/routines" component={withAuth(RoutinesHub)} />
      
      {/* CALENDAR / PROFILE route */}
      <Route path="/calendar" component={withAuth(HabitCalendar)} />
      
      <Route path="/settings" component={withAuth(Settings)} />
      <Route path="/admin" component={withAuth(AdminDashboard)} />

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
              <AudioControls />
              <CoachChat />
            </div>
          </ExerciseProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
