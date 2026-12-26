import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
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
  topicos: {
    id: string;
    nome: string;
  };
}

interface Matricula {
  id: string;
  status: string;
  progresso: number;
}

export function StudentCourseDetail() {
  const { id } = useParams();
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [aula, setAula] = useState<Aula | null>(null);
  const [loading, setLoading] = useState(true);
  const [matricula, setMatricula] = useState<Matricula | null>(null);

  useEffect(() => {
    if (id) {
      loadCourseData();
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
          .select('id, status, progresso')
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

      toast.success('Parabéns! Você concluiu esta aula! 🎉');
      loadCourseData();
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
      toast.success('Progresso atualizado!');
    } catch (error) {
      console.error('Erro ao atualizar progresso:', error);
      toast.error('Erro ao atualizar progresso');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'iniciante':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'intermediario':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'avancado':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'iniciante':
        return 'Iniciante';
      case 'intermediario':
        return 'Intermediário';
      case 'avancado':
        return 'Avançado';
      default:
        return difficulty;
    }
  };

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

  if (!aula) {
    return (
      <div className="text-center py-12">
        <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Aula não encontrada</h3>
        <p className="text-gray-600 mb-6">A aula que você está procurando não existe.</p>
        <Button onClick={() => navigate('/dashboard/aluno/minhas-aulas')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para Minhas Aulas
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="hover:bg-blue-50"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Voltar
        </Button>
      </div>

      {/* Course Header */}
      <Card className="border-0 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                {aula.topicos && (
                  <Badge variant="outline" className="border-white/30 text-white bg-white/10">
                    {aula.topicos.nome}
                  </Badge>
                )}
                <Badge className={`border ${getDifficultyColor(aula.nivel_dificuldade)}`}>
                  {getDifficultyLabel(aula.nivel_dificuldade)}
                </Badge>
              </div>
              <h1 className="text-4xl font-bold mb-3">{aula.titulo}</h1>
              <p className="text-blue-100 text-lg">{aula.descricao}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-blue-100">
            {aula.duracao_minutos && (
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{Math.ceil(aula.duracao_minutos / 60)} horas</span>
              </div>
            )}
            {matricula && (
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <span>{matricula.progresso}% concluído</span>
              </div>
            )}
          </div>
        </div>

        {/* Enrollment/Progress Section */}
        {matricula ? (
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Seu Progresso</span>
                  <span className="text-2xl font-bold text-blue-600">{matricula.progresso}%</span>
                </div>
                <Progress value={matricula.progresso} className="h-3" />
              </div>

              <div className="flex items-center gap-3">
                {matricula.status !== 'concluido' && (
                  <>
                    <Button
                      onClick={() => handleUpdateProgress(Math.min(100, matricula.progresso + 10))}
                      variant="outline"
                      className="border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Continuar Estudando
                    </Button>
                    {matricula.progresso >= 80 && (
                      <Button
                        onClick={handleConcluir}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Marcar como Concluído
                      </Button>
                    )}
                  </>
                )}
                {matricula.status === 'concluido' && (
                  <div className="flex items-center gap-2 text-green-600">
                    <Award className="h-5 w-5" />
                    <span className="font-semibold">Aula Concluída!</span>
                  </div>
                )}
                <AvaliarAula aulaId={aula.id} />
              </div>
            </div>
          </CardContent>
        ) : (
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-2">Você ainda não está matriculado nesta aula</p>
                <p className="text-sm text-gray-500">Matricule-se para começar a aprender!</p>
              </div>
              <MatricularAula aulaId={aula.id} onEnrollmentChange={loadCourseData} />
            </div>
          </CardContent>
        )}
      </Card>

      {/* Video Section */}
      {aula.video_url && (
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5 text-blue-600" />
              Vídeo da Aula
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-900">
              <iframe
                src={aula.video_url}
                className="w-full h-full"
                allowFullScreen
                title={aula.titulo}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Course Content */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Conteúdo da Aula
          </CardTitle>
          <CardDescription>
            Material de estudo completo sobre {aula.titulo}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg max-w-none">
            <MarkdownContent content={aula.conteudo} />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      {matricula && (
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-blue-600 text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Continue Aprendendo!</h3>
                  <p className="text-sm text-gray-600">
                    Você está indo muito bem. Continue assim!
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate('/dashboard/aluno/minhas-aulas')}
                variant="outline"
                className="border-blue-200 text-blue-600 hover:bg-blue-50"
              >
                Ver Todas as Aulas
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
