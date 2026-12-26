import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  BookOpen,
  UserCheck,
  Star,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfessorStats {
  totalStudents: number;
  totalClasses: number;
  totalEnrollments: number;
  averageRating: number;
}

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning';
  title: string;
  message: string;
  date: string;
}

export function ProfessorOverview() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<ProfessorStats>({
    totalStudents: 0,
    totalClasses: 0,
    totalEnrollments: 0,
    averageRating: 0,
  });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfessorData();
  }, [profile]);

  const loadProfessorData = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);

      // Buscar total de alunos
      const { data: students, error: studentsError } = await supabase
        .from('profiles')
        .select('id')
        .eq('role', 'aluno');

      if (studentsError) throw studentsError;

      // Buscar total de aulas
      const { data: classes, error: classesError } = await supabase
        .from('aulas')
        .select('id, ativa');

      if (classesError) throw classesError;

      // Buscar total de matrículas
      const { data: enrollments, error: enrollError } = await supabase
        .from('matriculas')
        .select('id');

      if (enrollError) throw enrollError;

      // Buscar avaliações (opcional - tabela pode não existir ainda)
      let ratings: any[] = [];
      try {
        const { data: ratingsData, error: ratingsError } = await supabase
          .from('avaliacoes')
          .select('nota');

        if (!ratingsError && ratingsData) {
          ratings = ratingsData;
        }
      } catch (error) {
        // Tabela não existe ainda - não é um erro crítico
        console.log('Tabela avaliacoes não encontrada (será criada em breve)');
      }

      const avgRating = ratings?.length
        ? ratings.reduce((sum, r) => sum + (r.nota || 0), 0) / ratings.length
        : 0;

      setStats({
        totalStudents: students?.length || 0,
        totalClasses: classes?.length || 0,
        totalEnrollments: enrollments?.length || 0,
        averageRating: avgRating,
      });

      // Criar notificações de exemplo
      const exampleNotifications: Notification[] = [
        {
          id: '1',
          type: 'success',
          title: 'Novo aluno matriculado',
          message: `${students?.length || 0} alunos ativos na plataforma`,
          date: new Date().toLocaleDateString('pt-BR'),
        },
        {
          id: '2',
          type: 'info',
          title: 'Cursos ativos',
          message: `${classes?.filter(c => c.ativa).length || 0} cursos ativos disponíveis`,
          date: new Date().toLocaleDateString('pt-BR'),
        },
      ];

      setNotifications(exampleNotifications);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      toast.error('Erro ao carregar dados do painel');
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Total de Alunos',
      value: stats.totalStudents,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
    },
    {
      title: 'Total de Cursos',
      value: stats.totalClasses,
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+5%',
    },
    {
      title: 'Total de Matrículas',
      value: stats.totalEnrollments,
      icon: UserCheck,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+18%',
    },
    {
      title: 'Avaliação Média',
      value: stats.averageRating.toFixed(1),
      icon: Star,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: '+0.3',
    },
  ];

  const chartData = [
    { month: 'Jan', students: 30 },
    { month: 'Fev', students: 45 },
    { month: 'Mar', students: 52 },
    { month: 'Abr', students: 68 },
    { month: 'Mai', students: 75 },
    { month: 'Jun', students: stats.totalStudents || 85 },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Bem-vindo, Professor {profile?.nome_completo?.split(' ')[0]}!
        </h1>
        <p className="text-gray-600 mt-2">
          Visão geral das suas atividades e desempenho da plataforma
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stat.change} este mês
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Growth Chart */}
        <Card className="border-none shadow-md lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Crescimento de Alunos
            </CardTitle>
            <CardDescription>Evolução nos últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ fill: '#2563eb', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesso rápido às funções principais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-start bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate('/dashboard/gerenciar-cursos')}
            >
              <BookOpen className="mr-2 h-4 w-4" />
              Gerenciar Cursos
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start border-blue-200 text-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/dashboard/alunos')}
            >
              <Users className="mr-2 h-4 w-4" />
              Ver Alunos
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start border-gray-200 hover:bg-gray-50"
              onClick={() => navigate('/dashboard/relatorios')}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Relatórios
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Notifications & Tasks */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Notifications */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Notificações Recentes</CardTitle>
            <CardDescription>Atualizações e alertas importantes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors"
                >
                  <div
                    className={`p-2 rounded-lg ${
                      notification.type === 'success'
                        ? 'bg-green-50'
                        : notification.type === 'warning'
                        ? 'bg-yellow-50'
                        : 'bg-blue-50'
                    }`}
                  >
                    {notification.type === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    ) : notification.type === 'warning' ? (
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                    ) : (
                      <Calendar className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{notification.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Tarefas Pendentes</CardTitle>
            <CardDescription>Itens que precisam de sua atenção</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                  <span className="text-sm text-gray-900">Revisar avaliações pendentes</span>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  3
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-purple-600"></div>
                  <span className="text-sm text-gray-900">Atualizar conteúdo dos cursos</span>
                </div>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  2
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-900">Responder dúvidas de alunos</span>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  5
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
