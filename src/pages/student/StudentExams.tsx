import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  ClipboardList,
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Trophy,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Play,
  Send,
  Award,
  Timer,
} from 'lucide-react';
import { toast } from 'sonner';

interface ScheduledExam {
  id: string;
  data_inicio: string;
  data_fim: string;
  status: string;
  iniciada_em: string | null;
  finalizada_em: string | null;
  tempo_gasto_minutos: number | null;
  nota_obtida: number | null;
  percentual_acerto: number | null;
  aprovado: boolean | null;
  prova: {
    id: string;
    titulo: string;
    descricao: string;
    duracao_minutos: number;
    nota_total: number;
    nota_aprovacao: number;
    instrucoes: string;
  };
}

interface Question {
  id: string;
  numero_questao: number;
  enunciado: string;
  explicacao: string;
  pontuacao: number;
  alternativas: Array<{
    id: string;
    letra: string;
    texto: string;
    correta: boolean;
  }>;
}

interface Answer {
  questao_id: string;
  alternativa_id: string | null;
}

export function StudentExams() {
  const { profile } = useAuth();
  const [exams, setExams] = useState<ScheduledExam[]>([]);
  const [loading, setLoading] = useState(true);
  const [examDialogOpen, setExamDialogOpen] = useState(false);
  const [resultsDialogOpen, setResultsDialogOpen] = useState(false);

  // Exam taking state
  const [currentExam, setCurrentExam] = useState<ScheduledExam | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadExams();
  }, [profile]);

  // Timer effect
  useEffect(() => {
    if (examDialogOpen && currentExam && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleSubmitExam(true); // Auto-submit when time runs out
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [examDialogOpen, currentExam, timeRemaining]);

  const loadExams = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('provas_agendadas')
        .select(`
          *,
          prova:provas (
            id,
            titulo,
            descricao,
            duracao_minutos,
            nota_total,
            nota_aprovacao,
            instrucoes
          )
        `)
        .eq('aluno_id', profile.id)
        .order('data_inicio', { ascending: false });

      if (error) throw error;

      setExams(data || []);
    } catch (error) {
      console.error('Erro ao carregar provas:', error);
      toast.error('Erro ao carregar provas');
    } finally {
      setLoading(false);
    }
  };

  const loadQuestionsAndStart = async (scheduledExam: ScheduledExam) => {
    try {
      // Verificar se pode iniciar
      const now = new Date();
      const dataInicio = new Date(scheduledExam.data_inicio);
      const dataFim = new Date(scheduledExam.data_fim);

      if (now < dataInicio) {
        toast.error('Esta prova ainda não está disponível');
        return;
      }

      if (now > dataFim) {
        toast.error('Esta prova já expirou');
        return;
      }

      // Carregar questões
      const { data: questionsData, error: questionsError } = await supabase
        .from('questoes_prova')
        .select(`
          *,
          alternativas:alternativas_questao (*)
        `)
        .eq('prova_id', scheduledExam.prova.id)
        .order('numero_questao');

      if (questionsError) throw questionsError;

      // Carregar respostas existentes (se já começou)
      const { data: existingAnswers } = await supabase
        .from('respostas_aluno')
        .select('questao_id, alternativa_id')
        .eq('prova_agendada_id', scheduledExam.id);

      setQuestions(questionsData || []);
      setAnswers(existingAnswers || []);
      setCurrentExam(scheduledExam);

      // Iniciar prova se não foi iniciada
      if (scheduledExam.status === 'pendente') {
        const { error: startError } = await supabase.rpc('iniciar_prova', {
          p_prova_agendada_id: scheduledExam.id,
        });

        if (startError) throw startError;

        // Atualizar status local
        scheduledExam.status = 'em_andamento';
        scheduledExam.iniciada_em = new Date().toISOString();
      }

      // Calcular tempo restante
      if (scheduledExam.iniciada_em) {
        const iniciado = new Date(scheduledExam.iniciada_em);
        const elapsed = Math.floor((now.getTime() - iniciado.getTime()) / 1000);
        const total = scheduledExam.prova.duracao_minutos * 60;
        setTimeRemaining(Math.max(0, total - elapsed));
      } else {
        setTimeRemaining(scheduledExam.prova.duracao_minutos * 60);
      }

      setCurrentQuestionIndex(0);
      setExamDialogOpen(true);
    } catch (error) {
      console.error('Erro ao iniciar prova:', error);
      toast.error('Erro ao iniciar prova');
    }
  };

  const handleSelectAnswer = async (alternativaId: string) => {
    if (!currentExam || !questions[currentQuestionIndex]) return;

    const questaoId = questions[currentQuestionIndex].id;

    // Atualizar localmente
    const newAnswers = answers.filter(a => a.questao_id !== questaoId);
    newAnswers.push({ questao_id: questaoId, alternativa_id: alternativaId });
    setAnswers(newAnswers);

    // Salvar no banco
    try {
      const { error } = await supabase.rpc('registrar_resposta', {
        p_prova_agendada_id: currentExam.id,
        p_questao_id: questaoId,
        p_alternativa_id: alternativaId,
      });

      if (error) throw error;
    } catch (error) {
      console.error('Erro ao salvar resposta:', error);
      toast.error('Erro ao salvar resposta');
    }
  };

  const handleSubmitExam = async (autoSubmit = false) => {
    if (!currentExam) return;

    const unanswered = questions.length - answers.length;
    if (unanswered > 0 && !autoSubmit) {
      if (!confirm(`Você tem ${unanswered} questão(ões) não respondida(s). Deseja entregar mesmo assim?`)) {
        return;
      }
    }

    try {
      setIsSubmitting(true);

      // Finalizar prova
      const { data, error } = await supabase.rpc('finalizar_prova', {
        p_prova_agendada_id: currentExam.id,
      });

      if (error) throw error;

      if (autoSubmit) {
        toast.warning('Tempo esgotado! Prova entregue automaticamente.');
      } else {
        toast.success('Prova entregue com sucesso!');
      }

      // Atualizar exame atual com resultados
      currentExam.nota_obtida = data[0].nota;
      currentExam.percentual_acerto = data[0].percentual;
      currentExam.aprovado = data[0].aprovado;
      currentExam.status = 'finalizada';

      setExamDialogOpen(false);
      setResultsDialogOpen(true);
      loadExams();
    } catch (error) {
      console.error('Erro ao finalizar prova:', error);
      toast.error('Erro ao finalizar prova');
    } finally {
      setIsSubmitting(false);
    }
  };

  const viewResults = (exam: ScheduledExam) => {
    setCurrentExam(exam);
    setResultsDialogOpen(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusBadge = (status: string, dataInicio: string, dataFim: string) => {
    const now = new Date();
    const inicio = new Date(dataInicio);
    const fim = new Date(dataFim);

    if (status === 'finalizada') {
      return <Badge className="bg-green-100 text-green-700">Concluída</Badge>;
    }
    if (status === 'em_andamento') {
      return <Badge className="bg-blue-100 text-blue-700">Em Andamento</Badge>;
    }
    if (now > fim) {
      return <Badge variant="destructive">Expirada</Badge>;
    }
    if (now < inicio) {
      return <Badge variant="secondary">Agendada</Badge>;
    }
    return <Badge className="bg-yellow-100 text-yellow-700">Disponível</Badge>;
  };

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers.find(a => a.questao_id === currentQuestion?.id);
  const progressPercentage = questions.length > 0 ? (answers.length / questions.length) * 100 : 0;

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
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-600 via-emerald-700 to-teal-900 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="h-6 w-6 text-green-200" />
            <span className="text-sm font-semibold text-green-200 uppercase tracking-wider">
              Avaliações
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-3">
            📝 Minhas Provas
          </h1>
          <p className="text-green-100 text-lg">
            Gerencie suas avaliações e acompanhe seu desempenho
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Provas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{exams.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <ClipboardList className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Concluídas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.filter(e => e.status === 'finalizada').length}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pendentes</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.filter(e => e.status === 'pendente' || e.status === 'em_andamento').length}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50">
                <AlertCircle className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Média Geral</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.filter(e => e.nota_obtida !== null).length > 0
                    ? (
                        exams
                          .filter(e => e.nota_obtida !== null)
                          .reduce((sum, e) => sum + (e.nota_obtida || 0), 0) /
                        exams.filter(e => e.nota_obtida !== null).length
                      ).toFixed(1)
                    : '-'}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exams List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => {
          const now = new Date();
          const inicio = new Date(exam.data_inicio);
          const fim = new Date(exam.data_fim);
          const canStart = now >= inicio && now <= fim && exam.status !== 'finalizada';

          return (
            <Card
              key={exam.id}
              className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{exam.prova.titulo}</CardTitle>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {getStatusBadge(exam.status, exam.data_inicio, exam.data_fim)}
                      {exam.aprovado !== null && (
                        <Badge className={exam.aprovado ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                          {exam.aprovado ? 'Aprovado' : 'Reprovado'}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="line-clamp-2">
                  {exam.prova.descricao || 'Sem descrição'}
                </CardDescription>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{exam.prova.duracao_minutos} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award className="h-4 w-4" />
                    <span>Nota: {exam.prova.nota_total}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(exam.data_inicio).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Timer className="h-4 w-4" />
                    <span>Até {new Date(exam.data_fim).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>

                {exam.nota_obtida !== null && (
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Sua Nota</span>
                      <span className="text-2xl font-bold text-blue-900">
                        {exam.nota_obtida.toFixed(1)}
                      </span>
                    </div>
                    <Progress value={exam.percentual_acerto || 0} className="h-2" />
                    <p className="text-xs text-gray-600 mt-1">
                      {exam.percentual_acerto?.toFixed(0)}% de acertos
                    </p>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  {canStart ? (
                    <Button
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800"
                      onClick={() => loadQuestionsAndStart(exam)}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      {exam.status === 'em_andamento' ? 'Continuar' : 'Iniciar'}
                    </Button>
                  ) : exam.status === 'finalizada' ? (
                    <Button
                      variant="outline"
                      className="flex-1 border-blue-200 text-blue-700"
                      onClick={() => viewResults(exam)}
                    >
                      Ver Resultados
                    </Button>
                  ) : (
                    <Button variant="outline" className="flex-1" disabled>
                      {now < inicio ? 'Aguardando' : 'Expirada'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {exams.length === 0 && (
        <Card className="border-0 shadow-lg">
          <CardContent className="py-16">
            <div className="text-center">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
                <ClipboardList className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Nenhuma prova agendada
              </h3>
              <p className="text-gray-600">
                Aguarde o professor agendar provas para você
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Exam Taking Dialog */}
      <Dialog open={examDialogOpen} onOpenChange={setExamDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{currentExam?.prova.titulo}</span>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                timeRemaining < 300 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
              }`}>
                <Clock className="h-5 w-5" />
                <span className="text-xl font-mono font-bold">{formatTime(timeRemaining)}</span>
              </div>
            </DialogTitle>
            <DialogDescription>
              Questão {currentQuestionIndex + 1} de {questions.length}
            </DialogDescription>
          </DialogHeader>

          {currentQuestion && (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progresso</span>
                  <span className="font-medium">{answers.length} de {questions.length} respondidas</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>

              {/* Question */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Badge className="bg-blue-600">
                    {currentQuestion.numero_questao}
                  </Badge>
                  <Badge variant="outline">
                    {currentQuestion.pontuacao} {currentQuestion.pontuacao === 1 ? 'ponto' : 'pontos'}
                  </Badge>
                </div>
                <p className="text-lg leading-relaxed">{currentQuestion.enunciado}</p>
              </div>

              {/* Alternatives */}
              <div className="space-y-3">
                {currentQuestion.alternativas.map((alt) => (
                  <button
                    key={alt.id}
                    onClick={() => handleSelectAnswer(alt.id)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                      currentAnswer?.alternativa_id === alt.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        currentAnswer?.alternativa_id === alt.id
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                      }`}>
                        {currentAnswer?.alternativa_id === alt.id && (
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-gray-700">{alt.letra})</span>
                        <span className="ml-2">{alt.texto}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Anterior
                </Button>

                {currentQuestionIndex === questions.length - 1 ? (
                  <Button
                    onClick={() => handleSubmitExam()}
                    disabled={isSubmitting}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Entregar Prova
                      </>
                    )}
                  </Button>
                ) : (
                  <Button
                    onClick={() => setCurrentQuestionIndex(Math.min(questions.length - 1, currentQuestionIndex + 1))}
                  >
                    Próxima
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Results Dialog */}
      <Dialog open={resultsDialogOpen} onOpenChange={setResultsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-600" />
              Resultados da Prova
            </DialogTitle>
          </DialogHeader>

          {currentExam && (
            <div className="space-y-6">
              <div className="text-center py-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
                <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${
                  currentExam.aprovado ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {currentExam.aprovado ? (
                    <Trophy className="h-12 w-12 text-green-600" />
                  ) : (
                    <AlertCircle className="h-12 w-12 text-red-600" />
                  )}
                </div>
                <h3 className="text-3xl font-bold mb-2">
                  Nota: {currentExam.nota_obtida?.toFixed(1)} / {currentExam.prova.nota_total}
                </h3>
                <p className="text-lg text-gray-600 mb-4">
                  {currentExam.percentual_acerto?.toFixed(0)}% de acertos
                </p>
                <Badge className={`text-lg px-6 py-2 ${
                  currentExam.aprovado
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {currentExam.aprovado ? '✓ Aprovado' : '✗ Reprovado'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-50">
                        <Clock className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Tempo Gasto</p>
                        <p className="text-xl font-bold">
                          {currentExam.tempo_gasto_minutos?.toFixed(0) || 0} min
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-50">
                        <Award className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Nota Mínima</p>
                        <p className="text-xl font-bold">
                          {currentExam.prova.nota_aprovacao}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  {currentExam.aprovado
                    ? 'Parabéns! Você atingiu a nota mínima necessária para aprovação.'
                    : 'Não desanime! Continue estudando e tente novamente na próxima oportunidade.'}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
