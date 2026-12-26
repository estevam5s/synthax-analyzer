import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MatricularAula } from '@/components/MatricularAula';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  BookOpen,
  Clock,
  TrendingUp,
  Star,
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';

interface Course {
  id: string;
  titulo: string;
  descricao: string;
  nivel_dificuldade: string;
  duracao_minutos: number;
  topicos?: { nome: string };
  isEnrolled?: boolean;
  totalEnrolled?: number;
}

export function StudentExploreCourses() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, [profile]);

  useEffect(() => {
    filterCourses();
  }, [searchTerm, courses]);

  const loadCourses = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);

      // Buscar todas as aulas ativas
      const { data: allCourses, error: coursesError } = await supabase
        .from('aulas')
        .select(`
          id,
          titulo,
          descricao,
          nivel_dificuldade,
          duracao_minutos,
          topicos (
            nome
          )
        `)
        .eq('ativa', true)
        .order('created_at', { ascending: false });

      if (coursesError) throw coursesError;

      // Buscar matrículas do aluno
      const { data: enrollments, error: enrollError } = await supabase
        .from('matriculas')
        .select('aula_id')
        .eq('aluno_id', profile.id);

      if (enrollError) throw enrollError;

      const enrolledIds = new Set(enrollments?.map(e => e.aula_id) || []);

      // Buscar total de matrículas por aula
      const { data: enrollmentCounts, error: countError } = await supabase
        .from('matriculas')
        .select('aula_id');

      if (countError) throw countError;

      const countMap = new Map<string, number>();
      enrollmentCounts?.forEach(e => {
        countMap.set(e.aula_id, (countMap.get(e.aula_id) || 0) + 1);
      });

      // Combinar dados
      const coursesWithEnrollment = (allCourses || []).map(course => ({
        ...course,
        isEnrolled: enrolledIds.has(course.id),
        totalEnrolled: countMap.get(course.id) || 0,
      }));

      setCourses(coursesWithEnrollment);
      setFilteredCourses(coursesWithEnrollment);
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
      toast.error('Erro ao carregar cursos disponíveis');
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    if (!searchTerm.trim()) {
      setFilteredCourses(courses);
      return;
    }

    const filtered = courses.filter(course =>
      course.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.descricao?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.topicos?.nome?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredCourses(filtered);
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Search className="h-8 w-8 text-blue-600" />
          Explorar Cursos
        </h1>
        <p className="text-gray-600 mt-2">
          Descubra novos cursos e expanda seus conhecimentos
        </p>
      </div>

      {/* Search Bar */}
      <Card className="border-none shadow-md">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Buscar cursos por título, descrição ou tópico..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-gray-200 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="border-none shadow-md hover:shadow-xl transition-all duration-200 flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{course.titulo}</CardTitle>
                  {course.topicos && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      {course.topicos.nome}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className="line-clamp-3 text-sm">
                {course.descricao || 'Sem descrição disponível'}
              </CardDescription>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{Math.ceil((course.duracao_minutos || 0) / 60)} horas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getDifficultyColor(course.nivel_dificuldade)}>
                    {course.nivel_dificuldade === 'iniciante' && 'Iniciante'}
                    {course.nivel_dificuldade === 'intermediario' && 'Intermediário'}
                    {course.nivel_dificuldade === 'avancado' && 'Avançado'}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>{course.totalEnrolled} alunos matriculados</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              {course.isEnrolled ? (
                <>
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => navigate(`/dashboard/aluno/aula/${course.id}`)}
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Ver Aula
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-200 text-green-600"
                    disabled
                  >
                    <Star className="mr-2 h-4 w-4" />
                    Matriculado
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
                    onClick={() => navigate(`/dashboard/aluno/aula/${course.id}`)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalhes
                  </Button>
                  <div className="flex-1">
                    <MatricularAula aulaId={course.id} onEnrollmentChange={loadCourses} />
                  </div>
                </>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card className="border-none shadow-md">
          <CardContent className="py-12">
            <div className="text-center">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum curso encontrado
              </h3>
              <p className="text-gray-600">
                Tente ajustar sua busca ou explore outras categorias
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
