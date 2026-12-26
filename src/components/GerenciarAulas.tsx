import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Eye, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

interface Topico {
  id: string;
  nome: string;
}

interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  conteudo: string;
  nivel_dificuldade: "iniciante" | "intermediario" | "avancado";
  duracao_minutos: number;
  ordem: number;
  ativa: boolean;
  topico_id: string;
  topicos?: {
    nome: string;
  };
  _count?: {
    matriculas: number;
  };
}

export const GerenciarAulas = () => {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [topicos, setTopicos] = useState<Topico[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAula, setEditingAula] = useState<Aula | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    conteudo: "",
    topico_id: "",
    nivel_dificuldade: "iniciante" as const,
    duracao_minutos: 30,
    ordem: 1,
    ativa: true,
  });

  useEffect(() => {
    fetchTopicos();
    fetchAulas();
  }, []);

  const fetchTopicos = async () => {
    try {
      const { data, error } = await supabase
        .from("topicos")
        .select("id, nome")
        .order("ordem");

      if (error) throw error;
      setTopicos(data || []);
    } catch (error) {
      console.error("Erro ao buscar tópicos:", error);
    }
  };

  const fetchAulas = async () => {
    try {
      const { data, error } = await supabase
        .from("aulas")
        .select(`
          *,
          topicos(nome)
        `)
        .order("ordem");

      if (error) throw error;

      // Buscar número de matrículas por aula
      const aulasComMatriculas = await Promise.all(
        (data || []).map(async (aula) => {
          const { count } = await supabase
            .from("matriculas")
            .select("id", { count: "exact" })
            .eq("aula_id", aula.id);

          return {
            ...aula,
            _count: { matriculas: count || 0 },
          };
        })
      );

      setAulas(aulasComMatriculas);
    } catch (error) {
      console.error("Erro ao buscar aulas:", error);
      toast.error("Erro ao carregar aulas");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingAula) {
        // Atualizar
        const { error } = await supabase
          .from("aulas")
          .update(formData)
          .eq("id", editingAula.id);

        if (error) throw error;
        toast.success("Aula atualizada com sucesso");
      } else {
        // Criar
        const { error } = await supabase.from("aulas").insert([formData]);

        if (error) throw error;
        toast.success("Aula criada com sucesso");
      }

      setDialogOpen(false);
      resetForm();
      fetchAulas();
    } catch (error) {
      console.error("Erro ao salvar aula:", error);
      toast.error("Erro ao salvar aula");
    }
  };

  const handleEdit = (aula: Aula) => {
    setEditingAula(aula);
    setFormData({
      titulo: aula.titulo,
      descricao: aula.descricao,
      conteudo: aula.conteudo,
      topico_id: aula.topico_id,
      nivel_dificuldade: aula.nivel_dificuldade,
      duracao_minutos: aula.duracao_minutos || 30,
      ordem: aula.ordem,
      ativa: aula.ativa,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (aulaId: string) => {
    if (!confirm("Tem certeza que deseja excluir esta aula?")) {
      return;
    }

    try {
      const { error } = await supabase.from("aulas").delete().eq("id", aulaId);

      if (error) throw error;
      toast.success("Aula excluída com sucesso");
      fetchAulas();
    } catch (error) {
      console.error("Erro ao excluir aula:", error);
      toast.error("Erro ao excluir aula");
    }
  };

  const toggleAtiva = async (aula: Aula) => {
    try {
      const { error } = await supabase
        .from("aulas")
        .update({ ativa: !aula.ativa })
        .eq("id", aula.id);

      if (error) throw error;
      toast.success(`Aula ${!aula.ativa ? "ativada" : "desativada"} com sucesso`);
      fetchAulas();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      toast.error("Erro ao atualizar status da aula");
    }
  };

  const resetForm = () => {
    setEditingAula(null);
    setFormData({
      titulo: "",
      descricao: "",
      conteudo: "",
      topico_id: "",
      nivel_dificuldade: "iniciante",
      duracao_minutos: 30,
      ordem: 1,
      ativa: true,
    });
  };

  const aulasFiltradas = aulas.filter((aula) =>
    aula.titulo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Gerenciar Aulas</CardTitle>
            <CardDescription>
              Criar, editar e organizar as aulas da plataforma
            </CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Aula
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingAula ? "Editar Aula" : "Criar Nova Aula"}
                </DialogTitle>
                <DialogDescription>
                  Preencha os detalhes da aula abaixo
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="titulo">Título</Label>
                  <Input
                    id="titulo"
                    value={formData.titulo}
                    onChange={(e) =>
                      setFormData({ ...formData, titulo: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="topico">Tópico</Label>
                  <Select
                    value={formData.topico_id}
                    onValueChange={(value) =>
                      setFormData({ ...formData, topico_id: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um tópico" />
                    </SelectTrigger>
                    <SelectContent>
                      {topicos.map((topico) => (
                        <SelectItem key={topico.id} value={topico.id}>
                          {topico.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    value={formData.descricao}
                    onChange={(e) =>
                      setFormData({ ...formData, descricao: e.target.value })
                    }
                    rows={2}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="conteudo">Conteúdo (Markdown)</Label>
                  <Textarea
                    id="conteudo"
                    value={formData.conteudo}
                    onChange={(e) =>
                      setFormData({ ...formData, conteudo: e.target.value })
                    }
                    rows={8}
                    placeholder="Digite o conteúdo da aula em Markdown..."
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="nivel">Nível</Label>
                    <Select
                      value={formData.nivel_dificuldade}
                      onValueChange={(value: any) =>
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

                  <div>
                    <Label htmlFor="duracao">Duração (min)</Label>
                    <Input
                      id="duracao"
                      type="number"
                      value={formData.duracao_minutos}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          duracao_minutos: parseInt(e.target.value),
                        })
                      }
                      min={1}
                    />
                  </div>

                  <div>
                    <Label htmlFor="ordem">Ordem</Label>
                    <Input
                      id="ordem"
                      type="number"
                      value={formData.ordem}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          ordem: parseInt(e.target.value),
                        })
                      }
                      min={1}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="ativa"
                    checked={formData.ativa}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, ativa: checked })
                    }
                  />
                  <Label htmlFor="ativa">Aula ativa</Label>
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setDialogOpen(false);
                      resetForm();
                    }}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingAula ? "Atualizar" : "Criar"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <Input
            placeholder="Buscar aula por título..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Badge variant="secondary">
            {aulasFiltradas.length} aula(s)
          </Badge>
        </div>

        {loading ? (
          <div className="text-center py-8">Carregando...</div>
        ) : aulasFiltradas.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Nenhuma aula encontrada
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ordem</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Tópico</TableHead>
                  <TableHead>Nível</TableHead>
                  <TableHead className="text-center">Matrículas</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aulasFiltradas.map((aula) => (
                  <TableRow key={aula.id}>
                    <TableCell>{aula.ordem}</TableCell>
                    <TableCell className="font-medium">{aula.titulo}</TableCell>
                    <TableCell>{aula.topicos?.nome}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {aula.nivel_dificuldade}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge>{aula._count?.matriculas || 0}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleAtiva(aula)}
                      >
                        {aula.ativa ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(aula)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(aula.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
