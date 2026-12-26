import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  ClipboardList,
  Plus,
  Clock,
  Users,
  BarChart3,
  Calendar,
  Edit,
  Trash2,
  Eye,
  Copy,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';

interface Exam {
  id: string;
  titulo: string;
  descricao: string;
  duracao_minutos: number;
  nota_total: number;
  nota_aprovacao: number;
  ativo: boolean;
  created_at: string;
  questoes_count?: number;
  alunos_agendados?: number;
  media_notas?: number;
}

interface Question {
  id: string;
  numero_questao: number;
  enunciado: string;
  explicacao: string;
  pontuacao: number;
  tipo_questao: string;
}

interface Alternative {
  id?: string;
  letra: string;
  texto: string;
  correta: boolean;
}

export function ProfessorExams() {
  const { profile } = useAuth();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Form states para criação de prova
  const [examForm, setExamForm] = useState({
    titulo: '',
    descricao: '',
    duracao_minutos: 60,
    nota_total: 10,
    nota_aprovacao: 6,
    instrucoes: '',
    material_estudo: '',
    embaralhar_questoes: false,
    embaralhar_alternativas: false,
  });

  const [questions, setQuestions] = useState<Array<{
    numero_questao: number;
    enunciado: string;
    explicacao: string;
    pontuacao: number;
    alternativas: Alternative[];
  }>>([]);

  const [currentQuestion, setCurrentQuestion] = useState({
    enunciado: '',
    explicacao: '',
    pontuacao: 1,
    alternativas: [
      { letra: 'A', texto: '', correta: false },
      { letra: 'B', texto: '', correta: false },
      { letra: 'C', texto: '', correta: false },
      { letra: 'D', texto: '', correta: false },
    ] as Alternative[],
  });

  const [agendamentoForm, setAgendamentoForm] = useState({
    data_inicio: '',
    hora_inicio: '',
    data_fim: '',
    hora_fim: '',
    para_todos: true,
  });

  useEffect(() => {
    loadExams();
  }, [profile]);

  const loadExams = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);

      const { data: examsData, error } = await supabase
        .from('provas')
        .select(`
          *,
          questoes_prova (count),
          provas_agendadas (count, nota_obtida)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedExams = (examsData || []).map(exam => ({
        ...exam,
        questoes_count: exam.questoes_prova?.[0]?.count || 0,
        alunos_agendados: exam.provas_agendadas?.length || 0,
        media_notas: exam.provas_agendadas && exam.provas_agendadas.length > 0
          ? exam.provas_agendadas.reduce((sum: number, p: any) => sum + (p.nota_obtida || 0), 0) /
            exam.provas_agendadas.length
          : 0,
      }));

      setExams(formattedExams);
    } catch (error) {
      console.error('Erro ao carregar provas:', error);
      toast.error('Erro ao carregar provas');
    } finally {
      setLoading(false);
    }
  };

  const addQuestion = () => {
    // Validar questão atual
    if (!currentQuestion.enunciado.trim()) {
      toast.error('Digite o enunciado da questão');
      return;
    }

    const alternativasPreenchidas = currentQuestion.alternativas.filter(a => a.texto.trim());
    if (alternativasPreenchidas.length < 2) {
      toast.error('Adicione pelo menos 2 alternativas');
      return;
    }

    const temCorreta = currentQuestion.alternativas.some(a => a.correta && a.texto.trim());
    if (!temCorreta) {
      toast.error('Marque a alternativa correta');
      return;
    }

    // Adicionar questão à lista
    setQuestions([
      ...questions,
      {
        numero_questao: questions.length + 1,
        ...currentQuestion,
      },
    ]);

    // Resetar formulário de questão
    setCurrentQuestion({
      enunciado: '',
      explicacao: '',
      pontuacao: 1,
      alternativas: [
        { letra: 'A', texto: '', correta: false },
        { letra: 'B', texto: '', correta: false },
        { letra: 'C', texto: '', correta: false },
        { letra: 'D', texto: '', correta: false },
      ],
    });

    toast.success(`Questão ${questions.length + 1} adicionada!`);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
    toast.success('Questão removida');
  };

  const createExam = async () => {
    if (!profile?.id) return;

    if (!examForm.titulo.trim()) {
      toast.error('Digite um título para a prova');
      return;
    }

    if (questions.length === 0) {
      toast.error('Adicione pelo menos uma questão');
      return;
    }

    try {
      // Criar prova
      const { data: examData, error: examError } = await supabase
        .from('provas')
        .insert({
          ...examForm,
          professor_id: profile.id,
        })
        .select()
        .single();

      if (examError) throw examError;

      // Criar questões
      for (const question of questions) {
        const { data: questionData, error: questionError } = await supabase
          .from('questoes_prova')
          .insert({
            prova_id: examData.id,
            numero_questao: question.numero_questao,
            enunciado: question.enunciado,
            explicacao: question.explicacao,
            pontuacao: question.pontuacao,
            tipo_questao: 'multipla_escolha',
          })
          .select()
          .single();

        if (questionError) throw questionError;

        // Criar alternativas
        const alternativasValidas = question.alternativas.filter(a => a.texto.trim());
        const alternativasData = alternativasValidas.map((alt, idx) => ({
          questao_id: questionData.id,
          letra: alt.letra,
          texto: alt.texto,
          correta: alt.correta,
          ordem: idx + 1,
        }));

        const { error: altError } = await supabase
          .from('alternativas_questao')
          .insert(alternativasData);

        if (altError) throw altError;
      }

      toast.success('Prova criada com sucesso!');
      setCurrentStep(3); // Ir para agendamento
      return examData.id;
    } catch (error) {
      console.error('Erro ao criar prova:', error);
      toast.error('Erro ao criar prova');
      return null;
    }
  };

  const scheduleExam = async (examId: string) => {
    if (!agendamentoForm.data_inicio || !agendamentoForm.data_fim) {
      toast.error('Preencha as datas de início e fim');
      return;
    }

    try {
      const dataInicio = new Date(`${agendamentoForm.data_inicio}T${agendamentoForm.hora_inicio || '00:00'}`);
      const dataFim = new Date(`${agendamentoForm.data_fim}T${agendamentoForm.hora_fim || '23:59'}`);

      if (dataFim <= dataInicio) {
        toast.error('A data de fim deve ser posterior à data de início');
        return;
      }

      if (agendamentoForm.para_todos) {
        // Agendar para todos os alunos
        const { data, error } = await supabase.rpc('agendar_prova_para_todos', {
          p_prova_id: examId,
          p_data_inicio: dataInicio.toISOString(),
          p_data_fim: dataFim.toISOString(),
        });

        if (error) throw error;

        toast.success(`Prova agendada para ${data || 0} alunos!`);
      }

      // Resetar formulários e fechar dialog
      resetForms();
      setDialogOpen(false);
      loadExams();
    } catch (error) {
      console.error('Erro ao agendar prova:', error);
      toast.error('Erro ao agendar prova');
    }
  };

  const handleCreateAndSchedule = async () => {
    const examId = await createExam();
    if (examId) {
      await scheduleExam(examId);
    }
  };

  const resetForms = () => {
    setExamForm({
      titulo: '',
      descricao: '',
      duracao_minutos: 60,
      nota_total: 10,
      nota_aprovacao: 6,
      instrucoes: '',
      material_estudo: '',
      embaralhar_questoes: false,
      embaralhar_alternativas: false,
    });
    setQuestions([]);
    setCurrentQuestion({
      enunciado: '',
      explicacao: '',
      pontuacao: 1,
      alternativas: [
        { letra: 'A', texto: '', correta: false },
        { letra: 'B', texto: '', correta: false },
        { letra: 'C', texto: '', correta: false },
        { letra: 'D', texto: '', correta: false },
      ],
    });
    setAgendamentoForm({
      data_inicio: '',
      hora_inicio: '',
      data_fim: '',
      hora_fim: '',
      para_todos: true,
    });
    setCurrentStep(1);
  };

  const toggleExamStatus = async (examId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('provas')
        .update({ ativo: !currentStatus })
        .eq('id', examId);

      if (error) throw error;

      toast.success(`Prova ${!currentStatus ? 'ativada' : 'desativada'} com sucesso`);
      loadExams();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const deleteExam = async (examId: string) => {
    if (!confirm('Tem certeza que deseja excluir esta prova? Esta ação não pode ser desfeita.')) {
      return;
    }

    try {
      const { error } = await supabase.from('provas').delete().eq('id', examId);

      if (error) throw error;

      toast.success('Prova excluída com sucesso');
      loadExams();
    } catch (error) {
      console.error('Erro ao excluir prova:', error);
      toast.error('Erro ao excluir prova');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ClipboardList className="h-8 w-8 text-blue-600" />
          Gerenciar Provas
        </h1>
        <p className="text-gray-600 mt-2">
          Crie, agende e gerencie provas para seus alunos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-none shadow-md">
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

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Provas Ativas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.filter(e => e.ativo).length}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Questões</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.reduce((sum, e) => sum + (e.questoes_count || 0), 0)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Alunos Agendados</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {exams.reduce((sum, e) => sum + (e.alunos_agendados || 0), 0)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-orange-50">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Exam Button */}
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForms();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 h-12 px-6">
              <Plus className="mr-2 h-5 w-5" />
              Criar Nova Prova
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-2xl">
                <ClipboardList className="h-6 w-6 text-blue-600" />
                Criar Nova Prova
              </DialogTitle>
              <DialogDescription>
                Siga os passos para criar uma prova completa
              </DialogDescription>
            </DialogHeader>

            {/* Steps Indicator */}
            <div className="flex items-center justify-center gap-4 py-4">
              <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="font-medium hidden md:block">Informações</span>
              </div>
              <div className="w-12 h-0.5 bg-gray-300"></div>
              <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="font-medium hidden md:block">Questões</span>
              </div>
              <div className="w-12 h-0.5 bg-gray-300"></div>
              <div className={`flex items-center gap-2 ${currentStep >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="font-medium hidden md:block">Agendamento</span>
              </div>
            </div>

            {/* Step 1: Informações da Prova */}
            {currentStep === 1 && (
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="titulo">Título da Prova *</Label>
                  <Input
                    id="titulo"
                    value={examForm.titulo}
                    onChange={(e) => setExamForm({ ...examForm, titulo: e.target.value })}
                    placeholder="Ex: Avaliação Final - Algoritmos de Ordenação"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    value={examForm.descricao}
                    onChange={(e) => setExamForm({ ...examForm, descricao: e.target.value })}
                    placeholder="Descrição detalhada sobre o conteúdo da prova..."
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duracao">Duração (minutos)</Label>
                    <Input
                      id="duracao"
                      type="number"
                      min="5"
                      value={examForm.duracao_minutos}
                      onChange={(e) => setExamForm({ ...examForm, duracao_minutos: parseInt(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nota_total">Nota Total</Label>
                    <Input
                      id="nota_total"
                      type="number"
                      step="0.5"
                      value={examForm.nota_total}
                      onChange={(e) => setExamForm({ ...examForm, nota_total: parseFloat(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nota_aprovacao">Nota para Aprovação</Label>
                    <Input
                      id="nota_aprovacao"
                      type="number"
                      step="0.5"
                      value={examForm.nota_aprovacao}
                      onChange={(e) => setExamForm({ ...examForm, nota_aprovacao: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instrucoes">Instruções para os Alunos</Label>
                  <Textarea
                    id="instrucoes"
                    value={examForm.instrucoes}
                    onChange={(e) => setExamForm({ ...examForm, instrucoes: e.target.value })}
                    placeholder="Instruções importantes sobre como realizar a prova..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="material">Material de Estudo (Opcional)</Label>
                  <Input
                    id="material"
                    value={examForm.material_estudo}
                    onChange={(e) => setExamForm({ ...examForm, material_estudo: e.target.value })}
                    placeholder="Ex: Capítulos 5 e 6 do livro texto"
                  />
                </div>

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={examForm.embaralhar_questoes}
                      onChange={(e) => setExamForm({ ...examForm, embaralhar_questoes: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Embaralhar questões</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={examForm.embaralhar_alternativas}
                      onChange={(e) => setExamForm({ ...examForm, embaralhar_alternativas: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Embaralhar alternativas</span>
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setCurrentStep(2)} className="bg-blue-600">
                    Próximo: Adicionar Questões
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Adicionar Questões */}
            {currentStep === 2 && (
              <div className="space-y-6 py-4">
                {/* Lista de questões adicionadas */}
                {questions.length > 0 && (
                  <div className="space-y-2">
                    <Label>Questões Adicionadas ({questions.length})</Label>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {questions.map((q, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">Questão {q.numero_questao}</p>
                            <p className="text-sm text-gray-600 line-clamp-1">{q.enunciado}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge>{q.pontuacao} pts</Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeQuestion(idx)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Formulário para nova questão */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-semibold">
                      Nova Questão #{questions.length + 1}
                    </Label>
                    <Input
                      type="number"
                      step="0.5"
                      value={currentQuestion.pontuacao}
                      onChange={(e) => setCurrentQuestion({ ...currentQuestion, pontuacao: parseFloat(e.target.value) })}
                      className="w-24"
                      placeholder="Pontos"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Enunciado *</Label>
                    <Textarea
                      value={currentQuestion.enunciado}
                      onChange={(e) => setCurrentQuestion({ ...currentQuestion, enunciado: e.target.value })}
                      placeholder="Digite o enunciado da questão..."
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Alternativas *</Label>
                    {currentQuestion.alternativas.map((alt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="correta"
                          checked={alt.correta}
                          onChange={() => {
                            const newAlts = currentQuestion.alternativas.map((a, i) => ({
                              ...a,
                              correta: i === idx,
                            }));
                            setCurrentQuestion({ ...currentQuestion, alternativas: newAlts });
                          }}
                          className="w-4 h-4 text-blue-600"
                        />
                        <Badge variant="outline" className="w-8">
                          {alt.letra}
                        </Badge>
                        <Input
                          value={alt.texto}
                          onChange={(e) => {
                            const newAlts = [...currentQuestion.alternativas];
                            newAlts[idx].texto = e.target.value;
                            setCurrentQuestion({ ...currentQuestion, alternativas: newAlts });
                          }}
                          placeholder={`Alternativa ${alt.letra}`}
                        />
                      </div>
                    ))}
                    <p className="text-xs text-gray-500">Selecione a alternativa correta</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Explicação da Resposta (Opcional)</Label>
                    <Textarea
                      value={currentQuestion.explicacao}
                      onChange={(e) => setCurrentQuestion({ ...currentQuestion, explicacao: e.target.value })}
                      placeholder="Explicação que será mostrada após a finalização..."
                      rows={2}
                    />
                  </div>

                  <Button onClick={addQuestion} variant="outline" className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Questão
                  </Button>
                </div>

                <div className="flex justify-between gap-2 pt-4">
                  <Button variant="outline" onClick={() => setCurrentStep(1)}>
                    Voltar
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(3)}
                    className="bg-blue-600"
                    disabled={questions.length === 0}
                  >
                    Próximo: Agendar Prova
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Agendamento */}
            {currentStep === 3 && (
              <div className="space-y-4 py-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-900">Agendar Prova</h3>
                  </div>
                  <p className="text-sm text-blue-700">
                    Configure quando a prova estará disponível para os alunos
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Data de Início</Label>
                    <Input
                      type="date"
                      value={agendamentoForm.data_inicio}
                      onChange={(e) => setAgendamentoForm({ ...agendamentoForm, data_inicio: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Hora de Início</Label>
                    <Input
                      type="time"
                      value={agendamentoForm.hora_inicio}
                      onChange={(e) => setAgendamentoForm({ ...agendamentoForm, hora_inicio: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Data de Fim</Label>
                    <Input
                      type="date"
                      value={agendamentoForm.data_fim}
                      onChange={(e) => setAgendamentoForm({ ...agendamentoForm, data_fim: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Hora de Fim</Label>
                    <Input
                      type="time"
                      value={agendamentoForm.hora_fim}
                      onChange={(e) => setAgendamentoForm({ ...agendamentoForm, hora_fim: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agendamentoForm.para_todos}
                      onChange={(e) => setAgendamentoForm({ ...agendamentoForm, para_todos: e.target.checked })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm font-medium">Agendar para todos os alunos</span>
                  </label>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <h4 className="font-semibold">Resumo da Prova</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Título:</span>
                      <p className="font-medium">{examForm.titulo || 'Sem título'}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Questões:</span>
                      <p className="font-medium">{questions.length}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Duração:</span>
                      <p className="font-medium">{examForm.duracao_minutos} minutos</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Nota Total:</span>
                      <p className="font-medium">{examForm.nota_total}</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between gap-2 pt-4">
                  <Button variant="outline" onClick={() => setCurrentStep(2)}>
                    Voltar
                  </Button>
                  <Button onClick={handleCreateAndSchedule} className="bg-green-600 hover:bg-green-700">
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Criar e Agendar Prova
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Exams List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <Card key={exam.id} className="border-none shadow-md hover:shadow-xl transition-all duration-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{exam.titulo}</CardTitle>
                  <div className="flex gap-2 mt-2">
                    <Badge variant={exam.ativo ? 'default' : 'secondary'} className={exam.ativo ? 'bg-green-100 text-green-700' : ''}>
                      {exam.ativo ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-2">
                {exam.descricao || 'Sem descrição'}
              </CardDescription>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{exam.duracao_minutos} min</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <ClipboardList className="h-4 w-4" />
                  <span>{exam.questoes_count} questões</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{exam.alunos_agendados} alunos</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>Nota: {exam.nota_total}</span>
                </div>
              </div>

              {exam.media_notas > 0 && (
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-700">Média de Notas</span>
                    <span className="text-lg font-bold text-blue-900">
                      {exam.media_notas.toFixed(1)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => toggleExamStatus(exam.id, exam.ativo)}
                >
                  {exam.ativo ? 'Desativar' : 'Ativar'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => deleteExam(exam.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {exams.length === 0 && (
        <Card className="border-none shadow-md">
          <CardContent className="py-12">
            <div className="text-center">
              <ClipboardList className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma prova criada ainda
              </h3>
              <p className="text-gray-600 mb-4">
                Comece criando sua primeira prova para avaliar seus alunos
              </p>
              <Button onClick={() => setDialogOpen(true)} className="bg-blue-600">
                <Plus className="mr-2 h-4 w-4" />
                Criar Primeira Prova
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
