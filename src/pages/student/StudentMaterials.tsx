import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FileText,
  Download,
  Eye,
  Search,
  BookOpen,
  TrendingUp,
  Sparkles,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';

interface Material {
  id: string;
  titulo: string;
  descricao: string;
  arquivo_url: string;
  arquivo_nome: string;
  arquivo_tamanho: number;
  categoria: string;
  nivel_dificuldade: string;
  tags: string[];
  visualizacoes: number;
  downloads: number;
  created_at: string;
  aulas?: {
    titulo: string;
  };
}

export function StudentMaterials() {
  const { profile } = useAuth();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [filteredMaterials, setFilteredMaterials] = useState<Material[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [viewedMaterials, setViewedMaterials] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadMaterials();
    loadViewedMaterials();
  }, [profile]);

  useEffect(() => {
    filterMaterials();
  }, [searchTerm, categoryFilter, difficultyFilter, materials]);

  const loadMaterials = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('materiais_estudo')
        .select(`
          *,
          aulas (
            titulo
          )
        `)
        .eq('ativo', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setMaterials(data || []);
      setFilteredMaterials(data || []);
    } catch (error) {
      console.error('Erro ao carregar materiais:', error);
      toast.error('Erro ao carregar materiais');
    } finally {
      setLoading(false);
    }
  };

  const loadViewedMaterials = async () => {
    if (!profile?.id) return;

    try {
      const { data, error } = await supabase
        .from('materiais_visualizacoes')
        .select('material_id')
        .eq('aluno_id', profile.id);

      if (error) throw error;

      const viewed = new Set(data?.map((v) => v.material_id) || []);
      setViewedMaterials(viewed);
    } catch (error) {
      console.error('Erro ao carregar materiais visualizados:', error);
    }
  };

  const filterMaterials = () => {
    let filtered = materials;

    // Filtro de busca
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (mat) =>
          mat.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mat.descricao?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mat.categoria?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mat.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filtro de categoria
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((mat) => mat.categoria === categoryFilter);
    }

    // Filtro de dificuldade
    if (difficultyFilter !== 'all') {
      filtered = filtered.filter((mat) => mat.nivel_dificuldade === difficultyFilter);
    }

    setFilteredMaterials(filtered);
  };

  const handleView = async (material: Material) => {
    if (!profile?.id) return;

    try {
      // Registrar visualização
      await supabase.rpc('incrementar_visualizacao_material', {
        p_material_id: material.id,
        p_aluno_id: profile.id,
      });

      // Atualizar estado local
      setViewedMaterials((prev) => new Set([...prev, material.id]));

      // Abrir PDF em nova aba
      window.open(material.arquivo_url, '_blank');

      toast.success('Material visualizado');
    } catch (error) {
      console.error('Erro ao registrar visualização:', error);
      // Ainda assim abrir o PDF
      window.open(material.arquivo_url, '_blank');
    }
  };

  const handleDownload = async (material: Material) => {
    try {
      // Incrementar contador de downloads
      await supabase.rpc('incrementar_download_material', {
        p_material_id: material.id,
      });

      // Criar link de download
      const link = document.createElement('a');
      link.href = material.arquivo_url;
      link.download = material.arquivo_nome;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Download iniciado');
    } catch (error) {
      console.error('Erro ao fazer download:', error);
      toast.error('Erro ao fazer download');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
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

  // Obter categorias únicas
  const categories = Array.from(new Set(materials.map((m) => m.categoria).filter(Boolean)));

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
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-purple-700 to-blue-900 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-6 w-6 text-purple-200" />
            <span className="text-sm font-semibold text-purple-200 uppercase tracking-wider">
              Biblioteca de Materiais
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-3">
            📚 Materiais de Estudo
          </h1>
          <p className="text-purple-100 text-lg">
            Acesse materiais exclusivos em PDF selecionados pelos professores
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Materiais</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{materials.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Materiais Visualizados</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{viewedMaterials.size}</p>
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
                <p className="text-sm font-medium text-gray-600">Progresso</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {materials.length > 0
                    ? Math.round((viewedMaterials.size / materials.length) * 100)
                    : 0}
                  %
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative md:col-span-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar materiais..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-gray-200 focus:border-blue-500"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Todas as categorias" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Todos os níveis" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os níveis</SelectItem>
                <SelectItem value="iniciante">Iniciante</SelectItem>
                <SelectItem value="intermediario">Intermediário</SelectItem>
                <SelectItem value="avancado">Avançado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Materials Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredMaterials.map((material) => {
          const isViewed = viewedMaterials.has(material.id);

          return (
            <Card
              key={material.id}
              className={`border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1 ${
                isViewed ? 'ring-2 ring-green-200' : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      {isViewed && (
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                      )}
                      <CardTitle className="text-lg line-clamp-2">{material.titulo}</CardTitle>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getDifficultyColor(material.nivel_dificuldade)}>
                        {material.nivel_dificuldade === 'iniciante' && 'Iniciante'}
                        {material.nivel_dificuldade === 'intermediario' && 'Intermediário'}
                        {material.nivel_dificuldade === 'avancado' && 'Avançado'}
                      </Badge>
                      {isViewed && (
                        <Badge className="bg-green-100 text-green-700">Visualizado</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="line-clamp-3">
                  {material.descricao || 'Material de estudo complementar'}
                </CardDescription>

                {material.categoria && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BookOpen className="h-4 w-4" />
                    <span>{material.categoria}</span>
                  </div>
                )}

                {material.aulas && (
                  <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg p-2">
                    <Star className="h-4 w-4" />
                    <span className="font-medium">{material.aulas.titulo}</span>
                  </div>
                )}

                {material.tags && material.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {material.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {material.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{material.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-4 text-sm text-gray-600 pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{material.visualizacoes || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    <span>{material.downloads || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    <span>{formatFileSize(material.arquivo_tamanho || 0)}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                    onClick={() => handleView(material)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Visualizar
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50"
                    onClick={() => handleDownload(material)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredMaterials.length === 0 && (
        <Card className="border-0 shadow-lg">
          <CardContent className="py-16">
            <div className="text-center">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
                <FileText className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Nenhum material encontrado
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || categoryFilter !== 'all' || difficultyFilter !== 'all'
                  ? 'Tente ajustar os filtros de busca'
                  : 'Aguarde novos materiais serem adicionados pelos professores'}
              </p>
              {(searchTerm || categoryFilter !== 'all' || difficultyFilter !== 'all') && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setCategoryFilter('all');
                    setDifficultyFilter('all');
                  }}
                >
                  Limpar Filtros
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
