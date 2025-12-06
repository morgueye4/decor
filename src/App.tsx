import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "./lib/i18n-context";
import { StickyHeader } from "./components/StickyHeader";
import Landing from "./pages/Landing";
import Gallery from "./pages/Gallery";
import Dashboard from "./pages/Dashboard";
import Deploy from "./pages/Deploy";
// TODO: Implement automation features later
// import Automation from "./pages/Automation";
import ServiceOverview from "./pages/ServiceOverview";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <StickyHeader />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/deploy" element={<ProtectedRoute><Deploy /></ProtectedRoute>} />
            {/* TODO: Implement automation features later */}
            {/* <Route path="/automation" element={<ProtectedRoute><Automation /></ProtectedRoute>} /> */}
            <Route path="/service/:id" element={<ProtectedRoute><ServiceOverview /></ProtectedRoute>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
