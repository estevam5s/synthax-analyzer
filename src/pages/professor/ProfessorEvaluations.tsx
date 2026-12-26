import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Star,
  MessageSquare,
  Search,
  TrendingUp,
  ThumbsUp,
} from 'lucide-react';
import { toast } from 'sonner';

interface Evaluation {
  id: string;
  nota: number;
  comentario: string;
  created_at: string;
  aluno: {
    nome_completo: string;
    email: string;
  };
  aula: {
    titulo: string;
  };
}

export function ProfessorEvaluations() {
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [filteredEvals, setFilteredEvals] = useState<Evaluation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    loadEvaluations();
  }, []);

  useEffect(() => {
    filterEvaluations();
  }, [searchTerm, evaluations]);

  const loadEvaluations = async () => {
    try {
      setLoading(true);

      // Buscar avaliações (opcional - tabela pode não existir ainda)
      let data: any[] = [];
      try {
        const { data: evaluationsData, error: evaluationsError } = await supabase
          .from('avaliacoes')
          .select(`
            id,
            nota,
            comentario,
            created_at,
            profiles:aluno_id (
              nome_completo,
              email
            ),
            aulas:aula_id (
              titulo
            )
          `)
          .order('created_at', { ascending: false });

        if (!evaluationsError && evaluationsData) {
          data = evaluationsData;
        }
      } catch (error) {
        // Tabela não existe ainda - não é um erro crítico
        console.log('Tabela avaliacoes não encontrada (será criada em breve)');
      }

      const formattedData = (data || []).map(item => ({
        id: item.id,
        nota: item.nota || 0,
        comentario: item.comentario || '',
        created_at: item.created_at,
        aluno: {
          nome_completo: (item.profiles as any)?.nome_completo || 'Aluno Desconhecido',
          email: (item.profiles as any)?.email || '',
        },
        aula: {
          titulo: (item.aulas as any)?.titulo || 'Curso Desconhecido',
        },
      }));

      setEvaluations(formattedData);
      setFilteredEvals(formattedData);

      // Calcular média
      const avg = formattedData.length
        ? formattedData.reduce((sum, e) => sum + e.nota, 0) / formattedData.length
        : 0;
      setAverageRating(avg);
    } catch (error) {
      console.error('Erro ao carregar avaliações:', error);
      toast.error('Erro ao carregar avaliações');
    } finally {
      setLoading(false);
    }
  };

  const filterEvaluations = () => {
    if (!searchTerm.trim()) {
      setFilteredEvals(evaluations);
      return;
    }

    const filtered = evaluations.filter(
      ev =>
        ev.aluno.nome_completo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ev.aula.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ev.comentario.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredEvals(filtered);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'fill-gray-200 text-gray-200'
        }`}
      />
    ));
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
          <Star className="h-8 w-8 text-blue-600" />
          Avaliações dos Alunos
        </h1>
        <p className="text-gray-600 mt-2">
          Visualize e analise as avaliações e feedbacks dos alunos sobre os cursos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Avaliações</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{evaluations.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avaliação Média</p>
                <div className="flex items-center gap-2 mt-2">
                  <p className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</p>
                  <div className="flex gap-0.5">{renderStars(Math.round(averageRating))}</div>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Taxa de Satisfação</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {evaluations.length
                    ? Math.round((evaluations.filter(e => e.nota >= 4).length / evaluations.length) * 100)
                    : 0}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <ThumbsUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar */}
      <Card className="border-none shadow-md">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Buscar por aluno, curso ou comentário..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-gray-200 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Evaluations List */}
      <div className="space-y-4">
        {filteredEvals.map((evaluation) => (
          <Card key={evaluation.id} className="border-none shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{evaluation.aula.titulo}</CardTitle>
                  <CardDescription className="mt-1">
                    Avaliado por: {evaluation.aluno.nome_completo} ({evaluation.aluno.email})
                  </CardDescription>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-0.5">{renderStars(evaluation.nota)}</div>
                  <span className="text-xs text-gray-500">
                    {new Date(evaluation.created_at).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </CardHeader>
            {evaluation.comentario && (
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="text-sm text-gray-700">{evaluation.comentario}</p>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {filteredEvals.length === 0 && (
        <Card className="border-none shadow-md">
          <CardContent className="py-12">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma avaliação encontrada
              </h3>
              <p className="text-gray-600">
                {searchTerm
                  ? 'Tente ajustar sua busca'
                  : 'As avaliações dos alunos aparecerão aqui'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
