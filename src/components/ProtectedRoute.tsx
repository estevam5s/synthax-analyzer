import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requirePayment?: boolean;
}

export const ProtectedRoute = ({
  children,
  requireAdmin = false,
  requirePayment = false
}: ProtectedRouteProps) => {
  const { user, profile, loading } = useAuth();
  // Modelo freemium: criar conta → dashboard → escolher plano depois.
  // O acesso ao painel é liberado; os limites são aplicados por plano (cotas no banco).
  const checkingPayment = false;

  if (loading || checkingPayment) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (requireAdmin && profile?.role !== "admin") {
    // Redirecionar aluno para seu dashboard personalizado
    if (profile?.role === "aluno" && profile?.nome_completo) {
      const nomeFormatado = profile.nome_completo
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/\s+/g, "-"); // Substitui espaços por hífen
      return <Navigate to={`/dashboard/aluno/${nomeFormatado}`} replace />;
    }
    return <Navigate to="/auth" replace />;
  }

  // Freemium: sem bloqueio de pagamento — o usuário escolhe o plano pelo painel.
  return <>{children}</>;
};
