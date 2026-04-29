import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import StudentPage from "@/pages/Student";
import TeacherPage from "@/pages/Teacher";
import UfrgsStudentPage from "@/pages/UfrgsStudent";
import UfrgsAdminPage from "@/pages/UfrgsAdmin";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={StudentPage} />
      <Route path="/professor" component={TeacherPage} />
      <Route path="/ufrgs" component={UfrgsStudentPage} />
      <Route path="/ufrgs/admin" component={UfrgsAdminPage} />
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