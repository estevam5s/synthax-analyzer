import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, TrendingUp, Users, BookOpen, Download, FileText, FileSpreadsheet, FileJson, FileCode } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import html2canvas from "html2canvas";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface AulaPopular {
  id: string;
  titulo: string;
  matriculas: number;
  media_avaliacoes: number;
  total_avaliacoes: number;
}

interface AlunoDesempenho {
  id: string;
  nome_completo: string;
  email: string;
  aulas_matriculadas: number;
  aulas_concluidas: number;
  media_notas: number;
  progresso_medio: number;
}

interface TopicoStats {
  nome: string;
  total_aulas: number;
  total_matriculas: number;
  media_avaliacoes: number;
}

export const Relatorios = () => {
  const [aulasPopulares, setAulasPopulares] = useState<AulaPopular[]>([]);
  const [alunosDesempenho, setAlunosDesempenho] = useState<AlunoDesempenho[]>([]);
  const [topicosStats, setTopicosStats] = useState<TopicoStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRelatorios();
  }, []);

  const fetchRelatorios = async () => {
    try {
      await Promise.all([
        fetchAulasPopulares(),
        fetchAlunosDesempenho(),
        fetchTopicosStats(),
      ]);
    } catch (error) {
      console.error("Erro ao buscar relatórios:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAulasPopulares = async () => {
    try {
      const { data: aulas, error } = await supabase
        .from("aulas")
        .select("id, titulo")
        .limit(10);

      if (error) throw error;

      const aulasComStats = await Promise.all(
        (aulas || []).map(async (aula) => {
          const [matriculasRes, avaliacoesRes] = await Promise.all([
            supabase
              .from("matriculas")
              .select("id", { count: "exact" })
              .eq("aula_id", aula.id),
            supabase
              .from("avaliacoes")
              .select("nota")
              .eq("aula_id", aula.id),
          ]);

          const avaliacoes = avaliacoesRes.data || [];
          const mediaAvaliacoes = avaliacoes.length
            ? avaliacoes.reduce((sum, a) => sum + a.nota, 0) / avaliacoes.length
            : 0;

          return {
            id: aula.id,
            titulo: aula.titulo,
            matriculas: matriculasRes.count || 0,
            media_avaliacoes: mediaAvaliacoes,
            total_avaliacoes: avaliacoes.length,
          };
        })
      );

      // Ordenar por número de matrículas
      aulasComStats.sort((a, b) => b.matriculas - a.matriculas);
      setAulasPopulares(aulasComStats.slice(0, 5));
    } catch (error) {
      console.error("Erro ao buscar aulas populares:", error);
    }
  };

  const fetchAlunosDesempenho = async () => {
    try {
      const { data: alunos, error } = await supabase
        .from("profiles")
        .select("id, nome_completo, email")
        .eq("role", "aluno")
        .limit(20);

      if (error) throw error;

      const alunosComDesempenho = await Promise.all(
        (alunos || []).map(async (aluno) => {
          const [matriculasRes, resolucoesRes] = await Promise.all([
            supabase.from("matriculas").select("*").eq("aluno_id", aluno.id),
            supabase
              .from("resolucoes_exercicios")
              .select("nota")
              .eq("aluno_id", aluno.id)
              .not("nota", "is", null),
          ]);

          const matriculas = matriculasRes.data || [];
          const resolucoes = resolucoesRes.data || [];

          const aulasConcluidas = matriculas.filter(
            (m) => m.status === "concluido"
          ).length;

          const progressoMedio = matriculas.length
            ? matriculas.reduce((sum, m) => sum + (m.progresso || 0), 0) /
              matriculas.length
            : 0;

          const mediaNotas = resolucoes.length
            ? resolucoes.reduce((sum, r) => sum + (r.nota || 0), 0) /
              resolucoes.length
            : 0;

          return {
            id: aluno.id,
            nome_completo: aluno.nome_completo,
            email: aluno.email,
            aulas_matriculadas: matriculas.length,
            aulas_concluidas: aulasConcluidas,
            media_notas: mediaNotas,
            progresso_medio: progressoMedio,
          };
        })
      );

      // Ordenar por progresso médio
      alunosComDesempenho.sort((a, b) => b.progresso_medio - a.progresso_medio);
      setAlunosDesempenho(alunosComDesempenho.slice(0, 10));
    } catch (error) {
      console.error("Erro ao buscar desempenho de alunos:", error);
    }
  };

  const fetchTopicosStats = async () => {
    try {
      const { data: topicos, error } = await supabase
        .from("topicos")
        .select("id, nome")
        .order("ordem");

      if (error) throw error;

      const topicosComStats = await Promise.all(
        (topicos || []).map(async (topico) => {
          const { data: aulas } = await supabase
            .from("aulas")
            .select("id")
            .eq("topico_id", topico.id);

          const aulaIds = (aulas || []).map((a) => a.id);

          const [matriculasRes, avaliacoesRes] = await Promise.all([
            supabase
              .from("matriculas")
              .select("id", { count: "exact" })
              .in("aula_id", aulaIds.length ? aulaIds : [""]),
            supabase
              .from("avaliacoes")
              .select("nota")
              .in("aula_id", aulaIds.length ? aulaIds : [""]),
          ]);

          const avaliacoes = avaliacoesRes.data || [];
          const mediaAvaliacoes = avaliacoes.length
            ? avaliacoes.reduce((sum, a) => sum + a.nota, 0) / avaliacoes.length
            : 0;

          return {
            nome: topico.nome,
            total_aulas: aulas?.length || 0,
            total_matriculas: matriculasRes.count || 0,
            media_avaliacoes: mediaAvaliacoes,
          };
        })
      );

      setTopicosStats(topicosComStats);
    } catch (error) {
      console.error("Erro ao buscar stats de tópicos:", error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando relatórios...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Aulas Mais Populares */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Aulas Mais Populares
          </CardTitle>
          <CardDescription>
            Ranking das aulas com mais matrículas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead className="text-center">Matrículas</TableHead>
                  <TableHead className="text-center">Avaliações</TableHead>
                  <TableHead className="text-right">Média</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aulasPopulares.map((aula, index) => (
                  <TableRow key={aula.id}>
                    <TableCell className="font-bold">{index + 1}</TableCell>
                    <TableCell className="font-medium">{aula.titulo}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{aula.matriculas}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {aula.total_avaliacoes}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">
                          {aula.media_avaliacoes.toFixed(1)}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Desempenho dos Alunos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Desempenho dos Alunos
          </CardTitle>
          <CardDescription>
            Top 10 alunos por progresso médio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead className="text-center">Matrículas</TableHead>
                  <TableHead className="text-center">Concluídas</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead className="text-right">Média Notas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alunosDesempenho.map((aluno, index) => (
                  <TableRow key={aluno.id}>
                    <TableCell className="font-bold">{index + 1}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{aluno.nome_completo}</div>
                        <div className="text-sm text-muted-foreground">
                          {aluno.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      {aluno.aulas_matriculadas}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{aluno.aulas_concluidas}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={aluno.progresso_medio} className="h-2" />
                        <span className="text-sm font-medium min-w-[3rem]">
                          {aluno.progresso_medio.toFixed(0)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {aluno.media_notas > 0
                        ? aluno.media_notas.toFixed(1)
                        : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas por Tópico */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Estatísticas por Tópico
          </CardTitle>
          <CardDescription>
            Visão geral de engajamento por tópico
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tópico</TableHead>
                  <TableHead className="text-center">Aulas</TableHead>
                  <TableHead className="text-center">Matrículas</TableHead>
                  <TableHead className="text-right">Média Avaliações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topicosStats.map((topico) => (
                  <TableRow key={topico.nome}>
                    <TableCell className="font-medium">{topico.nome}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{topico.total_aulas}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge>{topico.total_matriculas}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {topico.media_avaliacoes > 0 ? (
                        <div className="flex items-center justify-end gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{topico.media_avaliacoes.toFixed(1)}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
