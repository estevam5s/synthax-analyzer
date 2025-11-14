import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Brain, BookOpen, Trophy, TrendingUp, GraduationCap, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface DashboardStats {
  aulasMatriculadas: number;
  aulasConcluidas: number;
  exerciciosResolvidos: number;
  mediaNotas: number;
}

const StudentDashboard = () => {
  const { profile, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    aulasMatriculadas: 0,
    aulasConcluidas: 0,
    exerciciosResolvidos: 0,
    mediaNotas: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      navigate("/admin");
      return;
    }
    fetchStats();
  }, [isAdmin, navigate]);

  const fetchStats = async () => {
    try {
      const { data: matriculas } = await supabase
        .from("matriculas")
        .select("*")
        .eq("aluno_id", profile?.id);

      const { data: resolucoes } = await supabase
        .from("resolucoes_exercicios")
        .select("nota")
        .eq("aluno_id", profile?.id);

      const aulasConcluidas = matriculas?.filter((m) => m.status === "concluido").length || 0;
      const exerciciosResolvidos = resolucoes?.length || 0;
      const mediaNotas = resolucoes?.length
        ? resolucoes.reduce((sum, r) => sum + (r.nota || 0), 0) / resolucoes.length
        : 0;

      setStats({
        aulasMatriculadas: matriculas?.length || 0,
        aulasConcluidas,
        exerciciosResolvidos,
        mediaNotas,
      });
    } catch (error) {
      console.error("Erro ao buscar estatísticas:", error);
    } finally {
      setLoading(false);
    }
  };

  const progressoGeral = stats.aulasMatriculadas
    ? (stats.aulasConcluidas / stats.aulasMatriculadas) * 100
    : 0;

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
                Olá, {profile?.nome_completo}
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
          <h1 className="text-3xl font-bold mb-2">Meu Dashboard</h1>
          <p className="text-muted-foreground">
            Acompanhe seu progresso e continue aprendendo
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aulas Matriculadas</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.aulasMatriculadas}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aulas Concluídas</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.aulasConcluidas}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Exercícios Resolvidos</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.exerciciosResolvidos}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Média de Notas</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.mediaNotas.toFixed(1)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Progresso Geral</CardTitle>
            <CardDescription>
              Você completou {stats.aulasConcluidas} de {stats.aulasMatriculadas} aulas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progressoGeral} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              {progressoGeral.toFixed(0)}% concluído
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Explorar Aulas</CardTitle>
              <CardDescription>
                Descubra novas aulas e tópicos para aprender
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/aulas">
                <Button className="w-full">Ver Todas as Aulas</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Continue Aprendendo</CardTitle>
              <CardDescription>
                Retome seus estudos de onde parou
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/aulas">
                <Button variant="outline" className="w-full">
                  Minhas Aulas
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
