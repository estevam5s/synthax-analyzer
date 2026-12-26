import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Clock,
  Star,
  BookOpen,
  CheckCircle,
  Play,
  Award,
  TrendingUp,
  Sparkles,
  Users,
  Calendar,
  Target,
  FileText,
  Video,
  Download,
  Share2,
  Heart,
  MessageSquare,
  ThumbsUp,
  BarChart3,
  Zap,
  Trophy,
  Flame,
  BookMarked,
} from 'lucide-react';
import { toast } from 'sonner';
import { MarkdownContent } from '@/components/MarkdownContent';
import { MatricularAula } from '@/components/MatricularAula';
import { AvaliarAula } from '@/components/AvaliarAula';

interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  conteudo: string;
  nivel_dificuldade: 'iniciante' | 'intermediario' | 'avancado';
  duracao_minutos: number | null;
  video_url: string | null;
  created_at: string;
  topicos: {
    id: string;
    nome: string;
  };
}

interface Matricula {
  id: string;
  status: string;
  progresso: number;
  created_at: string;
}

interface Review {
  id: string;
  nota: number;
  comentario: string;
  created_at: string;
  profiles: {
    nome_completo: string;
  };
}

interface CourseStats {
  totalStudents: number;
  averageRating: number;
  totalReviews: number;
  completionRate: number;
}

export function StudentCourseDetail() {
  const { id } = useParams();
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [aula, setAula] = useState<Aula | null>(null);
  const [loading, setLoading] = useState(true);
  const [matricula, setMatricula] = useState<Matricula | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<CourseStats>({
    totalStudents: 0,
    averageRating: 0,
    totalReviews: 0,
    completionRate: 0,
  });
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      loadCourseData();
      loadReviews();
      loadStats();
    }
  }, [id]);

  const loadCourseData = async () => {
    try {
      setLoading(true);

      // Buscar dados da aula
      const { data: aulaData, error: aulaError } = await supabase
        .from('aulas')
        .select(`
          id,
          titulo,
          descricao,
          conteudo,
          nivel_dificuldade,
          duracao_minutos,
          video_url,
          created_at,
          topicos (
            id,
            nome
          )
        `)
        .eq('id', id)
        .single();

      if (aulaError) throw aulaError;
      setAula(aulaData);

      // Buscar matrícula do aluno
      if (profile?.id) {
        const { data: matriculaData, error: matriculaError } = await supabase
          .from('matriculas')
          .select('id, status, progresso, created_at')
          .eq('aluno_id', profile.id)
          .eq('aula_id', id)
          .single();

        if (!matriculaError && matriculaData) {
          setMatricula(matriculaData);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar aula:', error);
      toast.error('Erro ao carregar detalhes da aula');
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('avaliacoes')
        .select(`
          id,
          nota,
          comentario,
          created_at,
          profiles (
            nome_completo
          )
        `)
        .eq('aula_id', id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Erro ao carregar reviews:', error);
    }
  };

  const loadStats = async () => {
    try {
      // Total de estudantes
      const { count: totalStudents } = await supabase
        .from('matriculas')
        .select('id', { count: 'exact' })
        .eq('aula_id', id);

      // Avaliações
      const { data: ratings } = await supabase
        .from('avaliacoes')
        .select('nota')
        .eq('aula_id', id);

      const totalReviews = ratings?.length || 0;
      const averageRating = totalReviews > 0
        ? ratings.reduce((sum, r) => sum + r.nota, 0) / totalReviews
        : 0;

      // Taxa de conclusão
      const { count: completedCount } = await supabase
        .from('matriculas')
        .select('id', { count: 'exact' })
        .eq('aula_id', id)
        .eq('status', 'concluido');

      const completionRate = totalStudents && completedCount
        ? (completedCount / totalStudents) * 100
        : 0;

      setStats({
        totalStudents: totalStudents || 0,
        averageRating,
        totalReviews,
        completionRate,
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const handleConcluir = async () => {
    if (!matricula || !profile?.id) return;

    try {
      const { error } = await supabase
        .from('matriculas')
        .update({
          status: 'concluido',
          progresso: 100,
          data_conclusao: new Date().toISOString(),
        })
        .eq('id', matricula.id);

      if (error) throw error;

      toast.success('🎉 Parabéns! Você concluiu esta aula!', {
        description: 'Continue assim e alcance seus objetivos!',
      });
      loadCourseData();
      loadStats();
    } catch (error) {
      console.error('Erro ao concluir aula:', error);
      toast.error('Erro ao marcar aula como concluída');
    }
  };

  const handleUpdateProgress = async (newProgress: number) => {
    if (!matricula || !profile?.id) return;

    try {
      const { error } = await supabase
        .from('matriculas')
        .update({ progresso: newProgress })
        .eq('id', matricula.id);

      if (error) throw error;

      setMatricula({ ...matricula, progresso: newProgress });
      toast.success(`Progresso atualizado para ${newProgress}%!`);
    } catch (error) {
      console.error('Erro ao atualizar progresso:', error);
      toast.error('Erro ao atualizar progresso');
    }
  };

  const getDifficultyConfig = (difficulty: string) => {
    switch (difficulty) {
      case 'iniciante':
        return {
          color: 'bg-green-100 text-green-700 border-green-200',
          label: 'Iniciante',
          icon: '🌱',
        };
      case 'intermediario':
        return {
          color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
          label: 'Intermediário',
          icon: '⚡',
        };
      case 'avancado':
        return {
          color: 'bg-red-100 text-red-700 border-red-200',
          label: 'Avançado',
          icon: '🚀',
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          label: difficulty,
          icon: '📚',
        };
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200"></div>
            <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-blue-600 absolute top-0 left-0"></div>
          </div>
          <p className="text-gray-600 font-medium">Carregando curso...</p>
        </div>
      </div>
    );
  }

  if (!aula) {
    return (
      <div className="text-center py-16">
        <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
          <BookOpen className="h-16 w-16 text-gray-400" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Curso não encontrado</h3>
        <p className="text-gray-600 mb-6">O curso que você está procurando não existe.</p>
        <Button onClick={() => navigate('/dashboard/aluno/explorar-cursos')} className="bg-blue-600 hover:bg-blue-700">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para Cursos
        </Button>
      </div>
    );
  }

  const difficultyConfig = getDifficultyConfig(aula.nivel_dificuldade);

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="hover:bg-blue-50"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Voltar
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="hover:bg-red-50 hover:text-red-600">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="hover:bg-blue-50 hover:text-blue-600">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <Card className="border-none shadow-2xl overflow-hidden">
        <div className="relative h-64 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative h-full flex flex-col justify-end p-8 text-white">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              {aula.topicos && (
                <Badge variant="outline" className="border-white/40 text-white bg-white/20 backdrop-blur text-base px-4 py-1">
                  {aula.topicos.nome}
                </Badge>
              )}
              <Badge className={`border text-base px-4 py-1 ${difficultyConfig.color}`}>
                {difficultyConfig.icon} {difficultyConfig.label}
              </Badge>
              {matricula && (
                <Badge className="bg-green-500 border-none text-base px-4 py-1">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Matriculado
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">{aula.titulo}</h1>
            <p className="text-blue-100 text-lg mb-6 max-w-3xl">{aula.descricao}</p>

            {/* Stats Row */}
            <div className="flex items-center gap-6 flex-wrap">
              {aula.duracao_minutos && (
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span className="font-medium">{Math.ceil(aula.duracao_minutos / 60)} horas</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="font-medium">{stats.totalStudents} alunos</span>
              </div>
              {stats.totalReviews > 0 && (
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{stats.averageRating.toFixed(1)} ({stats.totalReviews} avaliações)</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                <span className="font-medium">{stats.completionRate.toFixed(0)}% concluem</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        {matricula && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-t-2 border-blue-200">
            <div className="max-w-4xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Seu Progresso no Curso</p>
                    <p className="text-2xl font-bold text-blue-600">{matricula.progresso}%</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Iniciado em</p>
                  <p className="font-medium">{new Date(matricula.created_at).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>
              <Progress value={matricula.progresso} className="h-4 mb-4" />

              <div className="flex items-center gap-3 flex-wrap">
                {matricula.status !== 'concluido' && (
                  <>
                    <Button
                      onClick={() => handleUpdateProgress(Math.min(100, matricula.progresso + 10))}
                      className="bg-blue-600 hover:bg-blue-700 shadow-lg"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Continuar Estudando
                    </Button>
                    {matricula.progresso >= 80 && (
                      <Button
                        onClick={handleConcluir}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg"
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Marcar como Concluído
                      </Button>
                    )}
                  </>
                )}
                {matricula.status === 'concluido' && (
                  <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-md">
                    <Award className="h-6 w-6 text-yellow-500" />
                    <div>
                      <p className="font-bold text-green-600">Aula Concluída!</p>
                      <p className="text-sm text-gray-600">Parabéns pelo seu progresso</p>
                    </div>
                  </div>
                )}
                <AvaliarAula aulaId={aula.id} />
              </div>
            </div>
          </div>
        )}

        {!matricula && (
          <CardContent className="p-8 bg-gradient-to-r from-gray-50 to-blue-50">
            <div className="flex items-center justify-between max-w-4xl">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Comece a aprender agora!</h3>
                <p className="text-gray-600">Matricule-se para ter acesso completo a este curso</p>
              </div>
              <MatricularAula aulaId={aula.id} onEnrollmentChange={loadCourseData} />
            </div>
          </CardContent>
        )}
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="content" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 h-14">
          <TabsTrigger value="content" className="text-base">
            <BookOpen className="h-4 w-4 mr-2" />
            Conteúdo
          </TabsTrigger>
          <TabsTrigger value="video" className="text-base">
            <Video className="h-4 w-4 mr-2" />
            Vídeo Aula
          </TabsTrigger>
          <TabsTrigger value="reviews" className="text-base">
            <Star className="h-4 w-4 mr-2" />
            Avaliações ({stats.totalReviews})
          </TabsTrigger>
          <TabsTrigger value="stats" className="text-base">
            <BarChart3 className="h-4 w-4 mr-2" />
            Estatísticas
          </TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <Card className="border-none shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
              <CardTitle className="text-2xl flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
                Material de Estudo Completo
              </CardTitle>
              <CardDescription className="text-base">
                Todo o conteúdo necessário para dominar {aula.titulo}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <MarkdownContent content={aula.conteudo} />
              </div>
            </CardContent>
          </Card>

          {/* Learning Objectives */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                O que você vai aprender
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {['Conceitos fundamentais', 'Prática hands-on', 'Projetos reais', 'Certificado de conclusão'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video">
          {aula.video_url ? (
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Play className="h-6 w-6 text-red-600" />
                  Vídeo Aula
                </CardTitle>
                <CardDescription>Aprenda assistindo nosso conteúdo em vídeo</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="aspect-video rounded-xl overflow-hidden bg-gray-900 shadow-2xl">
                  <iframe
                    src={aula.video_url}
                    className="w-full h-full"
                    allowFullScreen
                    title={aula.titulo}
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-none shadow-lg">
              <CardContent className="p-16 text-center">
                <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
                  <Video className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Vídeo em breve</h3>
                <p className="text-gray-600">O vídeo para esta aula ainda não está disponível</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          {/* Overall Rating */}
          <Card className="border-none shadow-xl">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <p className="text-6xl font-bold text-blue-600 mb-2">{stats.averageRating.toFixed(1)}</p>
                  {renderStars(Math.round(stats.averageRating))}
                  <p className="text-gray-600 mt-2">{stats.totalReviews} avaliações</p>
                </div>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map(rating => {
                    const count = reviews.filter(r => Math.round(r.nota) === rating).length;
                    const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
                    return (
                      <div key={rating} className="flex items-center gap-3">
                        <span className="text-sm font-medium w-12">{rating} estrelas</span>
                        <Progress value={percentage} className="flex-1 h-2" />
                        <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map(review => (
                <Card key={review.id} className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-600 text-white font-bold">
                          {review.profiles?.nome_completo?.charAt(0) || 'A'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-bold text-gray-900">{review.profiles?.nome_completo || 'Aluno'}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(review.created_at).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                          {renderStars(review.nota)}
                        </div>
                        {review.comentario && (
                          <p className="text-gray-700">{review.comentario}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-none shadow-lg">
                <CardContent className="p-12 text-center">
                  <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Nenhuma avaliação ainda</h3>
                  <p className="text-gray-600">Seja o primeiro a avaliar este curso!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-100 rounded-xl">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total de Alunos</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalStudents}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-yellow-100 rounded-xl">
                    <Star className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avaliação Média</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-green-100 rounded-xl">
                    <Trophy className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Taxa de Conclusão</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.completionRate.toFixed(0)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Informações do Curso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Criado em</p>
                      <p className="font-medium">{new Date(aula.created_at).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-600">Duração Total</p>
                      <p className="font-medium">{aula.duracao_minutos ? `${Math.ceil(aula.duracao_minutos / 60)} horas` : 'Não especificado'}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="text-sm text-gray-600">Nível</p>
                      <p className="font-medium">{difficultyConfig.icon} {difficultyConfig.label}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookMarked className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-600">Categoria</p>
                      <p className="font-medium">{aula.topicos?.nome || 'Geral'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* CTA Section */}
      {matricula && (
        <Card className="border-none shadow-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/20 rounded-xl backdrop-blur">
                  <Sparkles className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">Continue Aprendendo!</h3>
                  <p className="text-blue-100">
                    Você está fazendo um ótimo progresso. Não pare agora!
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate('/dashboard/aluno/minhas-aulas')}
                variant="secondary"
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
              >
                Ver Todos os Cursos
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
