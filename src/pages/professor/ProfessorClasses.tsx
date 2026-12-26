import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, Clock, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface ClassItem {
  id: string;
  titulo: string;
  descricao: string;
  nivel_dificuldade: string;
  duracao_minutos: number;
  ativa: boolean;
  topicos?: { nome: string };
  enrollmentCount?: number;
}

export function ProfessorClasses() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      setLoading(true);

      const { data: classesData, error: classesError } = await supabase
        .from('aulas')
        .select(`
          id,
          titulo,
          descricao,
          nivel_dificuldade,
          duracao_minutos,
          ativa,
          topicos (
            nome
          )
        `)
        .order('created_at', { ascending: false });

      if (classesError) throw classesError;

      // Buscar contagem de matrículas por aula
      const { data: enrollments, error: enrollError } = await supabase
        .from('matriculas')
        .select('aula_id');

      if (enrollError) throw enrollError;

      const enrollmentMap = new Map<string, number>();
      enrollments?.forEach(e => {
        enrollmentMap.set(e.aula_id, (enrollmentMap.get(e.aula_id) || 0) + 1);
      });

      const classesWithCount = (classesData || []).map(cls => ({
        ...cls,
        enrollmentCount: enrollmentMap.get(cls.id) || 0,
      }));

      setClasses(classesWithCount);
    } catch (error) {
      console.error('Erro ao carregar turmas:', error);
      toast.error('Erro ao carregar turmas');
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'iniciante':
        return 'bg-green-100 text-green-700';
      case 'intermediario':
        return 'bg-yellow-100 text-yellow-700';
      case 'avancado':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            Minhas Turmas
          </h1>
          <p className="text-gray-600 mt-2">
            Visualize e gerencie todas as turmas que você está ministrando
          </p>
        </div>
        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => navigate('/dashboard/gerenciar-cursos')}
        >
          <Edit className="mr-2 h-4 w-4" />
          Gerenciar Cursos
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Turmas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{classes.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <GraduationCap className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Turmas Ativas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {classes.filter(c => c.ativa).length}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <GraduationCap className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Alunos</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {classes.reduce((sum, c) => sum + (c.enrollmentCount || 0), 0)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Classes Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <Card key={cls.id} className="border-none shadow-md hover:shadow-xl transition-all duration-200 flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{cls.titulo}</CardTitle>
                  {cls.topicos && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      {cls.topicos.nome}
                    </Badge>
                  )}
                </div>
                <Badge
                  className={cls.ativa ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}
                >
                  {cls.ativa ? 'Ativa' : 'Inativa'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className="line-clamp-3 text-sm mb-4">
                {cls.descricao || 'Sem descrição disponível'}
              </CardDescription>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{Math.ceil((cls.duracao_minutos || 0) / 60)} horas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getDifficultyColor(cls.nivel_dificuldade)}>
                    {cls.nivel_dificuldade === 'iniciante' && 'Iniciante'}
                    {cls.nivel_dificuldade === 'intermediario' && 'Intermediário'}
                    {cls.nivel_dificuldade === 'avancado' && 'Avançado'}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{cls.enrollmentCount} alunos matriculados</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button
                variant="outline"
                className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => navigate(`/aulas/${cls.id}`)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Visualizar
              </Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate('/dashboard/gerenciar-cursos')}
              >
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {classes.length === 0 && (
        <Card className="border-none shadow-md">
          <CardContent className="py-12">
            <div className="text-center">
              <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma turma criada
              </h3>
              <p className="text-gray-600 mb-4">
                Comece criando sua primeira turma para gerenciar alunos e conteúdo
              </p>
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate('/dashboard/gerenciar-cursos')}
              >
                Criar Primeira Turma
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
