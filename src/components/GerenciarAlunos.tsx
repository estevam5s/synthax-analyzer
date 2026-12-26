import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { UserPlus, Trash2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Aluno {
  id: string;
  nome_completo: string;
  email: string;
  curso: string | null;
  created_at: string;
  _count?: {
    matriculas: number;
    avaliacoes: number;
  };
}

export const GerenciarAlunos = () => {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAlunos();
  }, []);

  const fetchAlunos = async () => {
    try {
      console.log('[GerenciarAlunos] Iniciando busca de alunos...');

      const { data, error } = await supabase
        .from("profiles")
        .select(`
          id,
          nome_completo,
          email,
          curso,
          created_at,
          role
        `)
        .eq("role", "aluno")
        .order("created_at", { ascending: false });

      console.log('[GerenciarAlunos] Resultado da query:', { data, error });

      if (error) {
        console.error('[GerenciarAlunos] Erro na query:', error);
        throw error;
      }

      console.log(`[GerenciarAlunos] ${data?.length || 0} alunos encontrados`);

      if (!data || data.length === 0) {
        console.warn('[GerenciarAlunos] Nenhum aluno encontrado com role="aluno"');
        setAlunos([]);
        return;
      }

      // Buscar estatísticas de cada aluno
      const alunosComStats = await Promise.all(
        (data || []).map(async (aluno) => {
          // Buscar matrículas
          const matriculas = await supabase
            .from("matriculas")
            .select("id", { count: "exact" })
            .eq("aluno_id", aluno.id);

          // Buscar avaliações (opcional - tabela pode não existir ainda)
          let avaliacoesCount = 0;
          try {
            const avaliacoes = await supabase
              .from("avaliacoes")
              .select("id", { count: "exact" })
              .eq("aluno_id", aluno.id);

            avaliacoesCount = avaliacoes.count || 0;
          } catch (error) {
            // Tabela não existe ainda - não é um erro crítico
            console.log('[GerenciarAlunos] Tabela avaliacoes não encontrada (será criada em breve)');
          }

          return {
            ...aluno,
            _count: {
              matriculas: matriculas.count || 0,
              avaliacoes: avaliacoesCount,
            },
          };
        })
      );

      console.log('[GerenciarAlunos] Alunos processados:', alunosComStats.length);
      setAlunos(alunosComStats);
    } catch (error) {
      console.error("[GerenciarAlunos] Erro ao buscar alunos:", error);
      toast.error("Erro ao carregar alunos");
      setAlunos([]);
    } finally {
      setLoading(false);
    }
  };

  const alunosFiltrados = alunos.filter(
    (aluno) =>
      aluno.nome_completo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteAluno = async (alunoId: string) => {
    if (!confirm("Tem certeza que deseja excluir este aluno? Esta ação não pode ser desfeita.")) {
      return;
    }

    try {
      const { error } = await supabase.from("profiles").delete().eq("id", alunoId);

      if (error) throw error;

      toast.success("Aluno excluído com sucesso");
      fetchAlunos();
    } catch (error) {
      console.error("Erro ao excluir aluno:", error);
      toast.error("Erro ao excluir aluno");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gerenciar Alunos</CardTitle>
        <CardDescription>
          Visualize e gerencie os alunos cadastrados na plataforma
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <Input
            placeholder="Buscar aluno por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Badge variant="secondary">
            {alunosFiltrados.length} aluno(s)
          </Badge>
        </div>

        {loading ? (
          <div className="text-center py-8">Carregando...</div>
        ) : alunosFiltrados.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Nenhum aluno encontrado
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Curso</TableHead>
                  <TableHead className="text-center">Matrículas</TableHead>
                  <TableHead className="text-center">Avaliações</TableHead>
                  <TableHead>Data Cadastro</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alunosFiltrados.map((aluno) => (
                  <TableRow key={aluno.id}>
                    <TableCell className="font-medium">
                      {aluno.nome_completo}
                    </TableCell>
                    <TableCell>{aluno.email}</TableCell>
                    <TableCell>{aluno.curso || "-"}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">
                        {aluno._count?.matriculas || 0}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">
                        {aluno._count?.avaliacoes || 0}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(aluno.created_at).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAluno(aluno.id)}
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
