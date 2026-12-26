import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Users, BookOpen, TrendingUp, LogOut, BarChart3, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ApiKeysManager } from "@/components/ApiKeysManager";
import { GerenciarAlunos } from "@/components/GerenciarAlunos";
import { GerenciarAulas } from "@/components/GerenciarAulas";
import { Relatorios } from "@/components/Relatorios";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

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
      // Buscar todos os alunos (sem filtro de professor_id por enquanto)
      const [alunosRes, aulasRes, matriculasRes, avaliacoesRes] = await Promise.all([
        supabase
          .from("profiles")
          .select("id", { count: "exact" })
          .eq("role", "aluno"),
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
                Professor: {profile?.nome_completo}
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
          <h1 className="text-3xl font-bold mb-2">Dashboard do Professor</h1>
          <p className="text-muted-foreground">
            Gerencie conteúdo, acompanhe alunos e analise o desempenho da plataforma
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

        {/* Gráficos */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Evolução de Alunos */}
          <Card>
            <CardHeader>
              <CardTitle>Evolução de Alunos (Últimos 6 Meses)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={[
                    { mes: "Jun", alunos: 5 },
                    { mes: "Jul", alunos: 8 },
                    { mes: "Ago", alunos: 12 },
                    { mes: "Set", alunos: 15 },
                    { mes: "Out", alunos: 18 },
                    { mes: "Nov", alunos: stats.totalAlunos },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="alunos"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Alunos"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráfico de Matrículas por Aula */}
          <Card>
            <CardHeader>
              <CardTitle>Distribuição de Matrículas</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { categoria: "Iniciante", matriculas: Math.floor(stats.totalMatriculas * 0.4) },
                    { categoria: "Intermediário", matriculas: Math.floor(stats.totalMatriculas * 0.35) },
                    { categoria: "Avançado", matriculas: Math.floor(stats.totalMatriculas * 0.25) },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="categoria" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="matriculas" fill="hsl(var(--primary))" name="Matrículas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráfico de Pizza - Status dos Alunos */}
          <Card>
            <CardHeader>
              <CardTitle>Status dos Alunos</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Ativos", value: Math.floor(stats.totalAlunos * 0.7) },
                      { name: "Inativos", value: Math.floor(stats.totalAlunos * 0.2) },
                      { name: "Novos", value: Math.floor(stats.totalAlunos * 0.1) },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="value"
                  >
                    <Cell fill="hsl(var(--primary))" />
                    <Cell fill="hsl(var(--accent))" />
                    <Cell fill="hsl(var(--muted))" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráfico de Desempenho */}
          <Card>
            <CardHeader>
              <CardTitle>Desempenho Médio por Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { categoria: "Big O", media: 7.5 },
                    { categoria: "Estruturas", media: 8.2 },
                    { categoria: "Algoritmos", media: 7.8 },
                    { categoria: "Grafos", media: 6.9 },
                    { categoria: "Dinâmica", media: 7.3 },
                  ]}
                  layout="horizontal"
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="categoria" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="media" fill="hsl(var(--accent))" name="Média de Notas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs de Gerenciamento */}
        <Tabs defaultValue="aulas" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="aulas" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Aulas
            </TabsTrigger>
            <TabsTrigger value="alunos" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Alunos
            </TabsTrigger>
            <TabsTrigger value="relatorios" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Relatórios
            </TabsTrigger>
            <TabsTrigger value="configuracoes" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configurações
            </TabsTrigger>
          </TabsList>

          <TabsContent value="aulas" className="space-y-4">
            <GerenciarAulas />
          </TabsContent>

          <TabsContent value="alunos" className="space-y-4">
            <GerenciarAlunos />
          </TabsContent>

          <TabsContent value="relatorios" className="space-y-4">
            <Relatorios />
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-4">
            <ApiKeysManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
