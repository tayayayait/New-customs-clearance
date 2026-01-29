import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DeclarationsPage from "./pages/DeclarationsPage";
import DeclarationDetailPage from "./pages/DeclarationDetailPage";
import AgentsPage from "./pages/AgentsPage";
import SystemPage from "./pages/SystemPage";
import ApiTestPage from "./pages/ApiTestPage";
import NotFound from "./pages/NotFound";
import AuthPage from "./pages/AuthPage";
import ExcelUploadPage from "./pages/ExcelUploadPage";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/import-status" element={<DeclarationsPage />} />
            <Route path="/declarations" element={<DeclarationsPage />} />
            <Route path="/declarations/:id" element={<DeclarationDetailPage />} />
            <Route path="/excel-upload" element={<ExcelUploadPage />} />
            <Route path="/excel-upload" element={<ExcelUploadPage />} />
            <Route path="/api-test" element={<ApiTestPage />} />
          </Route>

          {/* Admin/Manager Only Routes */}
          <Route element={<ProtectedRoute requiredRole="manager" />}>
            <Route path="/agents" element={<AgentsPage />} />
          </Route>

          {/* Admin Only Routes */}
          <Route element={<ProtectedRoute requiredRole="admin" />}>
            <Route path="/settings" element={<SystemPage />} />
            <Route path="/system" element={<SystemPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
