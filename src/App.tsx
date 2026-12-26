import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import TwoFactorGate from "@/components/TwoFactorGate";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LoadingProvider, useLoading } from "@/contexts/LoadingContext";
import { AlgoBotProvider } from "@/contexts/AlgoBotContext";
import { CookieConsentProvider } from "@/contexts/CookieConsentContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SplashScreen } from "@/components/SplashScreen";
import { PageTransition } from "@/components/PageTransition";
import { RouteProgressBar } from "@/components/RouteProgressBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AlgoBot } from "@/components/AlgoBot";
import { CookieBanner } from "@/components/CookieBanner";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { StudentDashboardNew } from "./pages/StudentDashboardNew";
import { ProfessorDashboardNew } from "./pages/ProfessorDashboardNew";
import Aulas from "./pages/Aulas";
import AulaDetail from "./pages/AulaDetail";
import NotFound from "./pages/NotFound";
import AdminFeedback from "./pages/AdminFeedback";
import AdminMarca from "./pages/AdminMarca";
import { BrandVars } from "./components/BrandVars";
import PaymentRequired from "./pages/PaymentRequired";
import Pricing from "./pages/Pricing";
import Billing from "./pages/Billing";
import AdminApp from "./pages/admin/AdminApp";
import AdminPortableClient from "./components/admin/AdminPortableClient";
import BigO from "./pages/BigO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "./pages/About";
import AppMobile from "./pages/AppMobile";
import DeviceTester from "./pages/DeviceTester";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import PaymentSuccess from "./pages/PaymentSuccess";
import VscodeExtension from "./pages/VscodeExtension";
import ComplexityAnalyzer from "./pages/ComplexityAnalyzer";
import TermsOfService from "./pages/TermsOfService";
import Privacy from "./pages/Privacy";
import Cookies from "./pages/Cookies";
import Careers from "./pages/Careers";
import Documentation from "./pages/Documentation";
import Support from "./pages/Support";
import FAQ from "./pages/FAQ";
import Status from "./pages/Status";
import AlgorithmVisualizer from "./pages/AlgorithmVisualizer";
import Labs from "./pages/Labs";
import Materials from "./pages/Materials";
import Exercises from "./pages/Exercises";
import Challenges from "./pages/Challenges";
import Certifications from "./pages/Certifications";
import LearningPaths from "./pages/LearningPaths";
import Tutorials from "./pages/Tutorials";
import Forum from "./pages/Forum";
import Events from "./pages/Events";
import CommunityProjects from "./pages/CommunityProjects";

import ChatwootLoader from "./components/ChatwootLoader";
const queryClient = new QueryClient();

const ConditionalLayout = () => {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/painel-admin') || location.pathname.startsWith('/painel-plataforma');
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/auth';
  // Nas telas de login/cadastro não mostramos navbar, footer nem o bot — só o formulário.
  const hideChrome = isDashboardRoute || isAuthRoute;

  return (
    <>
      {!hideChrome && <Navbar />}
      <main className="flex-1">
        <PageTransition>
          <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/login" element={<Auth />} />
                <Route path="/payment/required" element={<PaymentRequired />} />
                <Route path="/admin/feedback" element={<ProtectedRoute requireAdmin><AdminFeedback /></ProtectedRoute>} />
                <Route path="/admin/marca" element={<ProtectedRoute requireAdmin><AdminMarca /></ProtectedRoute>} />
                <Route path="/payment/success" element={<PaymentSuccess />} />

                {/* Dashboard do Professor (Admin) - Novo Design */}
                <Route
                  path="/dashboard/*"
                  element={
                    <ProtectedRoute requireAdmin requirePayment>
                      <ProfessorDashboardNew />
                    </ProtectedRoute>
                  }
                />

                {/* Dashboard do Aluno - Novo Design */}
                <Route
                  path="/dashboard/aluno/*"
                  element={
                    <ProtectedRoute requirePayment>
                      <StudentDashboardNew />
                    </ProtectedRoute>
                  }
                />

                {/* Rota legada /admin redireciona para /dashboard */}
                <Route
                  path="/admin"
                  element={<Navigate to="/dashboard" replace />}
                />

                <Route
                  path="/aulas"
                  element={
                    <ProtectedRoute requirePayment>
                      <Aulas />
                    </ProtectedRoute>
                  }
                />

                <Route path="/price" element={<Pricing />} />
                <Route path="/assinar" element={<ProtectedRoute><Billing /></ProtectedRoute>} />
                <Route path="/painel-admin/*" element={<ProtectedRoute requireAdmin><AdminApp /></ProtectedRoute>} />
                <Route path="/painel-plataforma" element={<ProtectedRoute requireAdmin><AdminPortableClient /></ProtectedRoute>} />
                <Route path="/dashboard/billing" element={<ProtectedRoute><Billing /></ProtectedRoute>} />
                <Route path="/big-o" element={<BigO />} />
                <Route path="/sobre" element={<About />} />
                <Route path="/app-mobile" element={<AppMobile />} />
                <Route path="/dispositivos" element={<DeviceTester />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contato" element={<Contact />} />
                <Route path="/extensao-vscode" element={<VscodeExtension />} />
                <Route path="/complexity" element={<ComplexityAnalyzer />} />
                <Route
                  path="/aulas/:id"
                  element={
                    <ProtectedRoute requirePayment>
                      <AulaDetail />
                    </ProtectedRoute>
                  }
                />

                {/* Páginas do Rodapé */}
                <Route path="/termos" element={<TermsOfService />} />
                <Route path="/privacidade" element={<Privacy />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/carreiras" element={<Careers />} />
                <Route path="/docs" element={<Documentation />} />
                <Route path="/suporte" element={<Support />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/status" element={<Status />} />

                {/* Páginas de Recursos e Aprendizado */}
                <Route path="/visualizador" element={<AlgorithmVisualizer />} />
                <Route path="/laboratorios" element={<Labs />} />
                <Route path="/materiais" element={<Materials />} />
                <Route path="/exercicios" element={<Exercises />} />
                <Route path="/desafios" element={<Challenges />} />
                <Route path="/certificacoes" element={<Certifications />} />
                <Route path="/trilhas" element={<LearningPaths />} />
                <Route path="/tutoriais" element={<Tutorials />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/eventos" element={<Events />} />
                <Route path="/projetos" element={<CommunityProjects />} />

                <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      {!hideChrome && <Footer />}
      {/* AlgoBot - Chatbot flutuante (não mostrar nos dashboards) */}
      
      {/* Cookie Banner */}
      <CookieBanner />
    </>
  );
};

const AppContent = () => {
  const { isInitialLoading, setInitialLoadingComplete } = useLoading();

  if (isInitialLoading) {
    return <SplashScreen onLoadComplete={setInitialLoadingComplete} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <RouteProgressBar />
      <ConditionalLayout />
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LoadingProvider>
      <ThemeProvider>
        <CookieConsentProvider>
          <AlgoBotProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <AuthProvider>
                  <BrandVars />
                  <TwoFactorGate />
                  <AppContent />
                </AuthProvider>
              <ChatwootLoader />
        </BrowserRouter>
            </TooltipProvider>
          </AlgoBotProvider>
        </CookieConsentProvider>
      </ThemeProvider>
    </LoadingProvider>
  </QueryClientProvider>
);

export default App;
