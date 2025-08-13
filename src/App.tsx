import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AuthProvider } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

// Lazy load pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const Campaigns = lazy(() => import("./pages/Campaigns"));
const Prospects = lazy(() => import("./pages/Prospects"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Audit = lazy(() => import("./pages/Audit"));
const Competitors = lazy(() => import("./pages/Competitors"));
const Assistant = lazy(() => import("./pages/Assistant"));
const Settings = lazy(() => import("./pages/Settings"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        // Don't retry if unauthorized
        if (error?.code === '401') {
          return false;
        }
        return failureCount < 2;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Loading component for lazy-loaded routes
const PageLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-muted/10 flex items-center justify-center">
    <div className="flex items-center space-x-3">
      <Loader2 className="h-5 w-5 animate-spin text-primary" />
      <span className="text-muted-foreground font-medium">Loading...</span>
    </div>
  </div>
);

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background to-muted/5">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <Suspense fallback={<PageLoader />}>
            {children}
          </Suspense>
        </main>
      </div>
    </SidebarProvider>
  </ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/landing" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected routes */}
              <Route path="/dashboard" element={
                <ProtectedLayout>
                  <Index />
                </ProtectedLayout>
              } />
              <Route path="/campaigns" element={
                <ProtectedLayout>
                  <Campaigns />
                </ProtectedLayout>
              } />
              <Route path="/prospects" element={
                <ProtectedLayout>
                  <Prospects />
                </ProtectedLayout>
              } />
              <Route path="/analytics" element={
                <ProtectedLayout>
                  <Analytics />
                </ProtectedLayout>
              } />
              <Route path="/audit" element={
                <ProtectedLayout>
                  <Audit />
                </ProtectedLayout>
              } />
              <Route path="/competitors" element={
                <ProtectedLayout>
                  <Competitors />
                </ProtectedLayout>
              } />
              <Route path="/assistant" element={
                <ProtectedLayout>
                  <Assistant />
                </ProtectedLayout>
              } />
              <Route path="/settings" element={
                <ProtectedLayout>
                  <Settings />
                </ProtectedLayout>
              } />
              
              {/* Catch all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
