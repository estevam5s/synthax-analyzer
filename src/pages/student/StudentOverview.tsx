import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Calendar,
  Play,
  CheckCircle2,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface StudentStats {
  enrolledCourses: number;
  completedCourses: number;
  exercisesSolved: number;
  averageGrade: number;
  overallProgress: number;
}

interface RecentActivity {
  id: string;
  type: string;
  title: string;
  date: string;
  status: string;
}

export function StudentOverview() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<StudentStats>({
    enrolledCourses: 0,
    completedCourses: 0,
    exercisesSolved: 0,
    averageGrade: 0,
    overallProgress: 0,
  });
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudentData();
  }, [profile]);

  const loadStudentData = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);

      const { data: enrollments, error: enrollError } = await supabase
        .from('matriculas')
        .select(`
          id,
          status,
          progresso,
          created_at,
          aulas (
            id,
            titulo,
            nivel_dificuldade
          )
        `)
        .eq('aluno_id', profile.id);

      if (enrollError) throw enrollError;

      // Buscar resoluções de exercícios (opcional - tabela pode não existir ainda)
      let solutions: any[] = [];
      try {
        const { data: solutionsData, error: solutionsError } = await supabase
          .from('resolucoes_exercicios')
          .select('nota')
          .eq('aluno_id', profile.id);

        if (!solutionsError && solutionsData) {
          solutions = solutionsData;
        }
      } catch (error) {
        // Tabela não existe ainda - não é um erro crítico
        console.log('Tabela resolucoes_exercicios não encontrada (será criada em breve)');
      }

      const enrolledCount = enrollments?.length || 0;
      const completedCount = enrollments?.filter(e => e.status === 'concluido').length || 0;
      const exercisesCount = solutions?.length || 0;
      const avgGrade = solutions?.length
        ? solutions.reduce((sum, s) => sum + (s.nota || 0), 0) / solutions.length
        : 0;
      const progress = enrolledCount > 0
        ? enrollments.reduce((sum, e) => sum + (e.progresso || 0), 0) / enrolledCount
        : 0;

      setStats({
        enrolledCourses: enrolledCount,
        completedCourses: completedCount,
        exercisesSolved: exercisesCount,
        averageGrade: avgGrade,
        overallProgress: progress,
      });

      const activities: RecentActivity[] = (enrollments || []).slice(0, 5).map(enrollment => ({
        id: enrollment.id,
        type: 'course',
        title: enrollment.aulas?.titulo || 'Curso sem título',
        date: new Date(enrollment.created_at).toLocaleDateString('pt-BR'),
        status: enrollment.status || 'em_progresso',
      }));

      setRecentActivities(activities);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      toast.error('Erro ao carregar dados do painel');
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Cursos Matriculados',
      value: stats.enrolledCourses,
      icon: BookOpen,
      gradient: 'from-blue-500 to-blue-600',
      lightBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      delay: '0ms',
    },
    {
      title: 'Cursos Concluídos',
      value: stats.completedCourses,
      icon: CheckCircle2,
      gradient: 'from-emerald-500 to-emerald-600',
      lightBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      delay: '100ms',
    },
    {
      title: 'Exercícios Resolvidos',
      value: stats.exercisesSolved,
      icon: Award,
      gradient: 'from-purple-500 to-purple-600',
      lightBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      delay: '200ms',
    },
    {
      title: 'Nota Média',
      value: stats.averageGrade.toFixed(1),
      icon: TrendingUp,
      gradient: 'from-amber-500 to-amber-600',
      lightBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      delay: '300ms',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 absolute top-0 left-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-6 w-6 text-blue-200" />
            <span className="text-sm font-semibold text-blue-200 uppercase tracking-wider">
              Bem-vindo de volta!
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-3">
            Olá, {profile?.nome_completo?.split(' ')[0]}! 👋
          </h1>
          <p className="text-blue-100 text-lg">
            Continue sua jornada de aprendizado e alcance seus objetivos
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card
            key={index}
            className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-2"
            style={{ animationDelay: stat.delay }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
                <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold">
                  <TrendingUp className="h-4 w-4" />
                  <span>+12%</span>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
              <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Progress Overview */}
      <Card className="border-0 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white shadow-sm">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl">Progresso Geral</CardTitle>
              <CardDescription className="text-base">
                Seu progresso médio em todos os cursos matriculados
              </CardDescription>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Progresso Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stats.overallProgress.toFixed(0)}%
              </span>
            </div>
            <div className="relative">
              <Progress value={stats.overallProgress} className="h-4" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse" />
            </div>
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" />
              Continue assim! Você está indo muito bem!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions & Recent Activities */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <Play className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle>Ações Rápidas</CardTitle>
                <CardDescription>Continue de onde você parou</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-start h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-300 group"
              onClick={() => navigate('/dashboard/aluno/minhas-aulas')}
            >
              <Play className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Continuar Aprendendo</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 group"
              onClick={() => navigate('/dashboard/aluno/laboratorios')}
            >
              <BookOpen className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Acessar Laboratórios</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-12 border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 group"
              onClick={() => navigate('/dashboard/aluno/explorar-cursos')}
            >
              <Calendar className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Explorar Novos Cursos</span>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-50">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <CardTitle>Atividades Recentes</CardTitle>
                <CardDescription>Suas últimas atividades na plataforma</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {recentActivities.length > 0 ? (
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="group flex items-start gap-3 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-300 cursor-pointer"
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-blue-700 transition-colors">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.date}</p>
                    </div>
                    <Badge
                      variant={activity.status === 'concluido' ? 'default' : 'secondary'}
                      className={
                        activity.status === 'concluido'
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-0'
                          : 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-0'
                      }
                    >
                      {activity.status === 'concluido' ? 'Concluído' : 'Em Progresso'}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">Nenhuma atividade recente ainda</p>
                <p className="text-sm text-gray-400 mt-1">Comece a explorar os cursos!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
