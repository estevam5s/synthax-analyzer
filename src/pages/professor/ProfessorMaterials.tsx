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
  FileText,
  Upload,
  Download,
  Eye,
  Trash2,
  Edit,
  Search,
  Plus,
  TrendingUp,
  BookOpen,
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
  ativo: boolean;
  visualizacoes: number;
  downloads: number;
  created_at: string;
  aulas?: {
    titulo: string;
  };
}

export function ProfessorMaterials() {
  const { profile } = useAuth();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [filteredMaterials, setFilteredMaterials] = useState<Material[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    categoria: '',
    nivel_dificuldade: 'intermediario',
    tags: '',
    aula_id: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    loadMaterials();
    loadCourses();
  }, [profile]);

  useEffect(() => {
    filterMaterials();
  }, [searchTerm, materials]);

  const loadCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('aulas')
        .select('id, titulo')
        .eq('ativa', true)
        .order('titulo');

      if (error) throw error;
      setCourses(data || []);
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
    }
  };

  const loadMaterials = async () => {
    if (!profile?.id) return;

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

  const filterMaterials = () => {
    if (!searchTerm.trim()) {
      setFilteredMaterials(materials);
      return;
    }

    const filtered = materials.filter(
      (mat) =>
        mat.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mat.descricao?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mat.categoria?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mat.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    setFilteredMaterials(filtered);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast.error('Apenas arquivos PDF são permitidos');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error('O arquivo deve ter no máximo 10MB');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !profile?.id) {
      toast.error('Selecione um arquivo PDF');
      return;
    }

    if (!formData.titulo.trim()) {
      toast.error('Digite um título para o material');
      return;
    }

    try {
      setUploading(true);

      // Upload do arquivo para o storage
      const fileExt = 'pdf';
      const fileName = `${profile.id}/${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('materiais-estudo')
        .upload(fileName, selectedFile);

      if (uploadError) throw uploadError;

      // Obter URL pública do arquivo
      const { data: urlData } = supabase.storage
        .from('materiais-estudo')
        .getPublicUrl(fileName);

      // Inserir registro no banco
      const tagsArray = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      const { error: insertError } = await supabase.from('materiais_estudo').insert({
        titulo: formData.titulo,
        descricao: formData.descricao,
        arquivo_url: urlData.publicUrl,
        arquivo_nome: selectedFile.name,
        arquivo_tamanho: selectedFile.size,
        professor_id: profile.id,
        categoria: formData.categoria,
        nivel_dificuldade: formData.nivel_dificuldade,
        tags: tagsArray,
        aula_id: formData.aula_id && formData.aula_id !== 'none' ? formData.aula_id : null,
      });

      if (insertError) throw insertError;

      toast.success('Material adicionado com sucesso!');
      setUploadDialogOpen(false);
      resetForm();
      loadMaterials();
    } catch (error) {
      console.error('Erro ao fazer upload:', error);
      toast.error('Erro ao adicionar material');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (materialId: string, arquivoUrl: string) => {
    if (!confirm('Tem certeza que deseja excluir este material?')) return;

    try {
      // Extrair caminho do arquivo da URL
      const urlParts = arquivoUrl.split('/');
      const filePath = urlParts.slice(-2).join('/');

      // Deletar arquivo do storage
      const { error: storageError } = await supabase.storage
        .from('materiais-estudo')
        .remove([filePath]);

      if (storageError) console.error('Erro ao deletar arquivo:', storageError);

      // Deletar registro do banco
      const { error: deleteError } = await supabase
        .from('materiais_estudo')
        .delete()
        .eq('id', materialId);

      if (deleteError) throw deleteError;

      toast.success('Material excluído com sucesso');
      loadMaterials();
    } catch (error) {
      console.error('Erro ao excluir material:', error);
      toast.error('Erro ao excluir material');
    }
  };

  const toggleAtivo = async (materialId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('materiais_estudo')
        .update({ ativo: !currentStatus })
        .eq('id', materialId);

      if (error) throw error;

      toast.success(`Material ${!currentStatus ? 'ativado' : 'desativado'} com sucesso`);
      loadMaterials();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      categoria: '',
      nivel_dificuldade: 'intermediario',
      tags: '',
      aula_id: '',
    });
    setSelectedFile(null);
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

  const totalVisualizacoes = materials.reduce((sum, m) => sum + (m.visualizacoes || 0), 0);
  const totalDownloads = materials.reduce((sum, m) => sum + (m.downloads || 0), 0);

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
          <FileText className="h-8 w-8 text-blue-600" />
          Materiais de Estudo
        </h1>
        <p className="text-gray-600 mt-2">
          Gerencie e compartilhe materiais de estudo em PDF com seus alunos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-none shadow-md">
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

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Visualizações</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalVisualizacoes}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Downloads</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalDownloads}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <Download className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <Card className="border-none shadow-md">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar por título, categoria, tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-gray-200 focus:border-blue-500"
              />
            </div>
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 h-12 px-6">
                  <Plus className="mr-2 h-5 w-5" />
                  Adicionar Material
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-blue-600" />
                    Adicionar Novo Material
                  </DialogTitle>
                  <DialogDescription>
                    Faça upload de um arquivo PDF para compartilhar com os alunos
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="titulo">Título *</Label>
                    <Input
                      id="titulo"
                      value={formData.titulo}
                      onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                      placeholder="Ex: Introdução aos Algoritmos de Ordenação"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      value={formData.descricao}
                      onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                      placeholder="Descreva brevemente o conteúdo do material..."
                      rows={3}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="categoria">Categoria</Label>
                      <Input
                        id="categoria"
                        value={formData.categoria}
                        onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                        placeholder="Ex: Algoritmos"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nivel">Nível de Dificuldade</Label>
                      <Select
                        value={formData.nivel_dificuldade}
                        onValueChange={(value) =>
                          setFormData({ ...formData, nivel_dificuldade: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="iniciante">Iniciante</SelectItem>
                          <SelectItem value="intermediario">Intermediário</SelectItem>
                          <SelectItem value="avancado">Avançado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="Ex: ordenação, quicksort, mergesort"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="aula">Vincular a uma Aula (Opcional)</Label>
                    <Select
                      value={formData.aula_id || 'none'}
                      onValueChange={(value) => setFormData({ ...formData, aula_id: value === 'none' ? '' : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma aula" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Nenhuma</SelectItem>
                        {courses.map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.titulo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="file">Arquivo PDF *</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 transition-colors">
                      <Input
                        id="file"
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="cursor-pointer"
                      />
                      {selectedFile && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                          <FileText className="h-4 w-4" />
                          <span>{selectedFile.name}</span>
                          <span className="text-gray-400">({formatFileSize(selectedFile.size)})</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">Tamanho máximo: 10MB</p>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setUploadDialogOpen(false);
                      resetForm();
                    }}
                    disabled={uploading}
                  >
                    Cancelar
                  </Button>
                  <Button onClick={handleUpload} disabled={uploading || !selectedFile}>
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" />
                        Adicionar Material
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Materials List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredMaterials.map((material) => (
          <Card
            key={material.id}
            className="border-none shadow-md hover:shadow-xl transition-all duration-200"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg line-clamp-2">{material.titulo}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge className={getDifficultyColor(material.nivel_dificuldade)}>
                      {material.nivel_dificuldade === 'iniciante' && 'Iniciante'}
                      {material.nivel_dificuldade === 'intermediario' && 'Intermediário'}
                      {material.nivel_dificuldade === 'avancado' && 'Avançado'}
                    </Badge>
                    <Badge
                      variant={material.ativo ? 'default' : 'secondary'}
                      className={material.ativo ? 'bg-green-100 text-green-700' : ''}
                    >
                      {material.ativo ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-3">
                {material.descricao || 'Sem descrição'}
              </CardDescription>

              {material.categoria && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BookOpen className="h-4 w-4" />
                  <span>{material.categoria}</span>
                </div>
              )}

              {material.tags && material.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {material.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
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
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => window.open(material.arquivo_url, '_blank')}
                >
                  <Eye className="mr-1 h-4 w-4" />
                  Visualizar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleAtivo(material.id, material.ativo)}
                >
                  {material.ativo ? 'Desativar' : 'Ativar'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(material.id, material.arquivo_url)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMaterials.length === 0 && (
        <Card className="border-none shadow-md">
          <CardContent className="py-12">
            <div className="text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum material encontrado
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm
                  ? 'Tente ajustar sua busca'
                  : 'Adicione materiais de estudo para seus alunos'}
              </p>
              {!searchTerm && (
                <Button onClick={() => setUploadDialogOpen(true)} className="bg-blue-600">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Primeiro Material
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
