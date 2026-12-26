import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Componente que redireciona automaticamente para o dashboard correto
 * - Admin -> /dashboard
 * - Aluno -> /dashboard/aluno/:nomeAluno
 */
export const DashboardRedirect = () => {
  const { profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;

    if (!profile) {
      navigate("/auth", { replace: true });
      return;
    }

    // Admin vai para /dashboard
    if (profile.role === "admin") {
      navigate("/dashboard", { replace: true });
      return;
    }

    // Aluno vai para /dashboard/aluno/:nome
    if (profile.role === "aluno" && profile.nome_completo) {
      const nomeFormatado = profile.nome_completo
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/\s+/g, "-"); // Substitui espaços por hífen

      navigate(`/dashboard/aluno/${nomeFormatado}`, { replace: true });
      return;
    }

    // Fallback
    navigate("/auth", { replace: true });
  }, [profile, loading, navigate]);

  // Mostrar loading enquanto redireciona
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Redirecionando...</p>
      </div>
    </div>
  );
};
