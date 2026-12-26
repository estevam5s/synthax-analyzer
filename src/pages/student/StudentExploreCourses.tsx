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
  Filter,
  SlidersHorizontal,
  Users,
  Award,
  PlayCircle,
  GraduationCap,
  Sparkles,
  BarChart3,
  Calendar,
  CheckCircle2,
  ArrowUpDown,
  Grid3x3,
  List,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from '@/components/ui/progress';

interface Course {
  id: string;
  titulo: string;
  descricao: string;
  nivel_dificuldade: string;
  duracao_minutos: number;
  topicos?: { nome: string; id: string };
  isEnrolled?: boolean;
  totalEnrolled?: number;
  averageRating?: number;
  totalReviews?: number;
  created_at?: string;
  conteudo?: string;
}

interface TopicStats {
  id: string;
  nome: string;
  total_courses: number;
  total_enrollments: number;
}

export function StudentExploreCourses() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [topicStats, setTopicStats] = useState<TopicStats[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filtros
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [enrollmentFilter, setEnrollmentFilter] = useState<string>('all');

  useEffect(() => {
    loadCourses();
    loadTopicStats();
  }, [profile]);

  useEffect(() => {
    filterAndSortCourses();
  }, [searchTerm, courses, selectedTopic, selectedDifficulty, sortBy, enrollmentFilter]);

  const loadTopicStats = async () => {
    try {
      const { data: topicos, error } = await supabase
        .from('topicos')
        .select('id, nome')
        .order('ordem');

      if (error) throw error;

      const statsPromises = (topicos || []).map(async (topico) => {
        const { data: aulas } = await supabase
          .from('aulas')
          .select('id')
          .eq('topico_id', topico.id)
          .eq('ativa', true);

        const aulaIds = (aulas || []).map(a => a.id);

        const { count } = await supabase
          .from('matriculas')
          .select('id', { count: 'exact' })
          .in('aula_id', aulaIds.length ? aulaIds : ['']);

        return {
          id: topico.id,
          nome: topico.nome,
          total_courses: aulas?.length || 0,
          total_enrollments: count || 0,
        };
      });

      const stats = await Promise.all(statsPromises);
      setTopicStats(stats);
    } catch (error) {
      console.error('Erro ao carregar estatísticas de tópicos:', error);
    }
  };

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
          created_at,
          conteudo,
          topicos (
            id,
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

      // Buscar avaliações por aula
      const { data: ratings } = await supabase
        .from('avaliacoes')
        .select('aula_id, nota');

      const ratingsMap = new Map<string, { total: number; count: number }>();
      (ratings || []).forEach(r => {
        const current = ratingsMap.get(r.aula_id) || { total: 0, count: 0 };
        ratingsMap.set(r.aula_id, {
          total: current.total + r.nota,
          count: current.count + 1,
        });
      });

      // Combinar dados
      const coursesWithData = (allCourses || []).map(course => {
        const ratingData = ratingsMap.get(course.id);
        return {
          ...course,
          isEnrolled: enrolledIds.has(course.id),
          totalEnrolled: countMap.get(course.id) || 0,
          averageRating: ratingData ? ratingData.total / ratingData.count : 0,
          totalReviews: ratingData?.count || 0,
        };
      });

      setCourses(coursesWithData);
      setFilteredCourses(coursesWithData);
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
      toast.error('Erro ao carregar cursos disponíveis');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortCourses = () => {
    let filtered = [...courses];

    // Filtro de busca
    if (searchTerm.trim()) {
      filtered = filtered.filter(course =>
        course.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.descricao?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.topicos?.nome?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro de tópico
    if (selectedTopic !== 'all') {
      filtered = filtered.filter(course => course.topicos?.id === selectedTopic);
    }

    // Filtro de dificuldade
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(course => course.nivel_dificuldade === selectedDifficulty);
    }

    // Filtro de matrícula
    if (enrollmentFilter === 'enrolled') {
      filtered = filtered.filter(course => course.isEnrolled);
    } else if (enrollmentFilter === 'notEnrolled') {
      filtered = filtered.filter(course => !course.isEnrolled);
    }

    // Ordenação
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => (b.totalEnrolled || 0) - (a.totalEnrolled || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      case 'newest':
        filtered.sort((a, b) =>
          new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime()
        );
        break;
      case 'title':
        filtered.sort((a, b) => a.titulo.localeCompare(b.titulo));
        break;
      case 'duration':
        filtered.sort((a, b) => (a.duracao_minutos || 0) - (b.duracao_minutos || 0));
        break;
    }

    setFilteredCourses(filtered);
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

  const renderCourseCard = (course: Course) => (
    <Card
      key={course.id}
      className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group overflow-hidden"
    >
      {/* Course Image/Header */}
      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-xl line-clamp-2 mb-2">{course.titulo}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {course.topicos && (
              <Badge variant="outline" className="border-white/40 text-white bg-white/20 backdrop-blur">
                {course.topicos.nome}
              </Badge>
            )}
            <Badge className={`border ${getDifficultyColor(course.nivel_dificuldade)}`}>
              {getDifficultyLabel(course.nivel_dificuldade)}
            </Badge>
          </div>
        </div>
        {course.isEnrolled && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-500 text-white border-none">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Matriculado
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="flex-1 p-6">
        <CardDescription className="line-clamp-3 text-sm mb-4">
          {course.descricao || 'Sem descrição disponível'}
        </CardDescription>

        <div className="space-y-3">
          {/* Rating */}
          {course.totalReviews && course.totalReviews > 0 ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.round(course.averageRating || 0)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {course.averageRating?.toFixed(1)}
              </span>
              <span className="text-sm text-gray-500">
                ({course.totalReviews} {course.totalReviews === 1 ? 'avaliação' : 'avaliações'})
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Star className="h-4 w-4" />
              <span>Sem avaliações ainda</span>
            </div>
          )}

          {/* Duration */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="font-medium">{Math.ceil((course.duracao_minutos || 0) / 60)} horas de conteúdo</span>
          </div>

          {/* Students Enrolled */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4 text-purple-600" />
            <span className="font-medium">{course.totalEnrolled} {course.totalEnrolled === 1 ? 'aluno' : 'alunos'} matriculado{course.totalEnrolled === 1 ? '' : 's'}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2 p-6 pt-0 bg-gray-50">
        {course.isEnrolled ? (
          <>
            <Button
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
              onClick={() => navigate(`/dashboard/aluno/aula/${course.id}`)}
            >
              <PlayCircle className="mr-2 h-4 w-4" />
              Continuar Curso
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="outline"
              className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300"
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
  );

  const renderCourseList = (course: Course) => (
    <Card
      key={course.id}
      className="border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row">
        {/* Left side - Image */}
        <div className="w-full md:w-64 h-48 md:h-auto bg-gradient-to-br from-blue-500 to-purple-600 relative">
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-4 left-4 right-4">
            {course.topicos && (
              <Badge variant="outline" className="border-white/40 text-white bg-white/20 backdrop-blur">
                {course.topicos.nome}
              </Badge>
            )}
          </div>
          {course.isEnrolled && (
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-500 text-white border-none">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Matriculado
              </Badge>
            </div>
          )}
        </div>

        {/* Right side - Content */}
        <div className="flex-1 p-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-900">{course.titulo}</h3>
                <Badge className={`border ${getDifficultyColor(course.nivel_dificuldade)}`}>
                  {getDifficultyLabel(course.nivel_dificuldade)}
                </Badge>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.descricao}</p>

              <div className="flex flex-wrap gap-4 text-sm">
                {/* Rating */}
                {course.totalReviews && course.totalReviews > 0 ? (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.averageRating?.toFixed(1)}</span>
                    <span className="text-gray-500">({course.totalReviews})</span>
                  </div>
                ) : (
                  <span className="text-gray-400">Sem avaliações</span>
                )}

                <div className="flex items-center gap-1 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{Math.ceil((course.duracao_minutos || 0) / 60)}h</span>
                </div>

                <div className="flex items-center gap-1 text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{course.totalEnrolled} alunos</span>
                </div>
              </div>
            </div>

            <div className="flex md:flex-col gap-2">
              {course.isEnrolled ? (
                <Button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  onClick={() => navigate(`/dashboard/aluno/aula/${course.id}`)}
                >
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Continuar
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/dashboard/aluno/aula/${course.id}`)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Detalhes
                  </Button>
                  <MatricularAula aulaId={course.id} onEnrollmentChange={loadCourses} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Carregando cursos incríveis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-xl backdrop-blur">
            <GraduationCap className="h-10 w-10" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Explorar Cursos</h1>
            <p className="text-blue-100 text-lg">
              Descubra {courses.length} cursos incríveis para impulsionar sua carreira
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <BookOpen className="h-4 w-4" />
              <span>Total Cursos</span>
            </div>
            <p className="text-3xl font-bold">{courses.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <CheckCircle2 className="h-4 w-4" />
              <span>Matriculado</span>
            </div>
            <p className="text-3xl font-bold">{courses.filter(c => c.isEnrolled).length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <Sparkles className="h-4 w-4" />
              <span>Disponíveis</span>
            </div>
            <p className="text-3xl font-bold">{courses.filter(c => !c.isEnrolled).length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <Award className="h-4 w-4" />
              <span>Categorias</span>
            </div>
            <p className="text-3xl font-bold">{topicStats.length}</p>
          </div>
        </div>
      </div>

      {/* Filtros e Busca */}
      <Card className="border-none shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar por título, descrição, categoria..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-xl"
              />
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {/* Topic Filter */}
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas Categorias</SelectItem>
                  {topicStats.map(topic => (
                    <SelectItem key={topic.id} value={topic.id}>
                      {topic.nome} ({topic.total_courses})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Difficulty Filter */}
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Dificuldade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas Dificuldades</SelectItem>
                  <SelectItem value="iniciante">Iniciante</SelectItem>
                  <SelectItem value="intermediario">Intermediário</SelectItem>
                  <SelectItem value="avancado">Avançado</SelectItem>
                </SelectContent>
              </Select>

              {/* Enrollment Filter */}
              <Select value={enrollmentFilter} onValueChange={setEnrollmentFilter}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Matrícula" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="enrolled">Matriculados</SelectItem>
                  <SelectItem value="notEnrolled">Não Matriculados</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort By */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Mais Populares</SelectItem>
                  <SelectItem value="rating">Melhor Avaliados</SelectItem>
                  <SelectItem value="newest">Mais Recentes</SelectItem>
                  <SelectItem value="title">Título (A-Z)</SelectItem>
                  <SelectItem value="duration">Duração</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  className="flex-1 h-12"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  className="flex-1 h-12"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                Mostrando <span className="font-bold text-gray-900">{filteredCourses.length}</span> de {courses.length} cursos
              </span>
              {(searchTerm || selectedTopic !== 'all' || selectedDifficulty !== 'all' || enrollmentFilter !== 'all') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTopic('all');
                    setSelectedDifficulty('all');
                    setEnrollmentFilter('all');
                  }}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Limpar Filtros
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid/List */}
      {filteredCourses.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map(renderCourseCard)}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCourses.map(renderCourseList)}
          </div>
        )
      ) : (
        <Card className="border-none shadow-lg">
          <CardContent className="py-16">
            <div className="text-center">
              <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Nenhum curso encontrado
              </h3>
              <p className="text-gray-600 mb-6">
                Tente ajustar seus filtros ou buscar por outros termos
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTopic('all');
                  setSelectedDifficulty('all');
                  setEnrollmentFilter('all');
                }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Limpar Filtros
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Featured Topics */}
      {topicStats.length > 0 && (
        <Card className="border-none shadow-lg bg-gradient-to-br from-gray-50 to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="h-6 w-6 text-blue-600" />
              Categorias em Destaque
            </CardTitle>
            <CardDescription>Explore cursos por categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {topicStats.map(topic => (
                <Card
                  key={topic.id}
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-500"
                  onClick={() => setSelectedTopic(topic.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{topic.nome}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{topic.total_courses} cursos</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{topic.total_enrollments} alunos</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
