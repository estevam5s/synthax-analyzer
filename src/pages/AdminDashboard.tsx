import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Users, BookOpen, TrendingUp, LogOut, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface AdminStats {
  totalAlunos: number;
  totalAulas: number;
  totalMatriculas: number;
  mediaAvaliacoes: number;
}

const AdminDashboard = () => {
  const { profile, signOut } = useAuth();
  const [stats, setStats] = useState<AdminStats>({
    totalAlunos: 0,
    totalAulas: 0,
    totalMatriculas: 0,
    mediaAvaliacoes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [alunosRes, aulasRes, matriculasRes, avaliacoesRes] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact" }).eq("role", "aluno"),
        supabase.from("aulas").select("id", { count: "exact" }),
        supabase.from("matriculas").select("id", { count: "exact" }),
        supabase.from("avaliacoes").select("nota"),
      ]);

      const mediaAvaliacoes = avaliacoesRes.data?.length
        ? avaliacoesRes.data.reduce((sum, a) => sum + a.nota, 0) / avaliacoesRes.data.length
        : 0;

      setStats({
        totalAlunos: alunosRes.count || 0,
        totalAulas: aulasRes.count || 0,
        totalMatriculas: matriculasRes.count || 0,
        mediaAvaliacoes,
      });
    } catch (error) {
      console.error("Erro ao buscar estatísticas:", error);
      toast.error("Erro ao carregar estatísticas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AlgoMaster</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Admin: {profile?.nome_completo}
              </span>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard Administrativo</h1>
          <p className="text-muted-foreground">
            Gerencie aulas, alunos e acompanhe o desempenho da plataforma
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAlunos}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total de Aulas</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAulas}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total de Matrículas</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalMatriculas}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Média de Avaliações</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.mediaAvaliacoes.toFixed(1)} ⭐
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciar Aulas</CardTitle>
              <CardDescription>
                Criar, editar e organizar aulas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/aulas">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Ver Aulas
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ver Alunos</CardTitle>
              <CardDescription>
                Acompanhar o progresso dos alunos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Lista de Alunos
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Relatórios</CardTitle>
              <CardDescription>
                Visualizar métricas e relatórios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                <TrendingUp className="h-4 w-4 mr-2" />
                Ver Relatórios
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
