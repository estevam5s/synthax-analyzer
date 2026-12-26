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
import {
  Star,
  TrendingUp,
  Users,
  BookOpen,
  Download,
  FileText,
  FileSpreadsheet,
  FileJson,
  FileCode,
  DollarSign,
  Calendar,
  Award,
  BarChart3,
  PieChart as PieChartIcon,
  Filter,
  RefreshCw,
  Printer
} from "lucide-react";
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
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AulaPopular {
  id: string;
  titulo: string;
  matriculas: number;
  media_avaliacoes: number;
  total_avaliacoes: number;
  receita: number;
}

interface AlunoDesempenho {
  id: string;
  nome_completo: string;
  email: string;
  aulas_matriculadas: number;
  aulas_concluidas: number;
  media_notas: number;
  progresso_medio: number;
  data_ultimo_acesso: string;
}

interface TopicoStats {
  nome: string;
  total_aulas: number;
  total_matriculas: number;
  media_avaliacoes: number;
  receita: number;
}

interface ReceitaStats {
  total_receita: number;
  total_assinaturas: number;
  valor_assinatura: number;
  receita_mes_atual: number;
  crescimento_mes: number;
  receita_por_mes: { mes: string; receita: number }[];
}

interface GlobalStats {
  total_alunos: number;
  total_aulas: number;
  total_matriculas: number;
  taxa_conclusao: number;
  media_satisfacao: number;
  tempo_medio_conclusao: number;
}

const VALOR_ASSINATURA = 249.00;
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export const RelatoriosAvancados = () => {
  const [aulasPopulares, setAulasPopulares] = useState<AulaPopular[]>([]);
  const [alunosDesempenho, setAlunosDesempenho] = useState<AlunoDesempenho[]>([]);
  const [topicosStats, setTopicosStats] = useState<TopicoStats[]>([]);
  const [receitaStats, setReceitaStats] = useState<ReceitaStats>({
    total_receita: 0,
    total_assinaturas: 0,
    valor_assinatura: VALOR_ASSINATURA,
    receita_mes_atual: 0,
    crescimento_mes: 0,
    receita_por_mes: [],
  });
  const [globalStats, setGlobalStats] = useState<GlobalStats>({
    total_alunos: 0,
    total_aulas: 0,
    total_matriculas: 0,
    taxa_conclusao: 0,
    media_satisfacao: 0,
    tempo_medio_conclusao: 0,
  });
  const [loading, setLoading] = useState(true);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchRelatorios();
  }, []);

  const fetchRelatorios = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchGlobalStats(),
        fetchReceitaStats(),
        fetchAulasPopulares(),
        fetchAlunosDesempenho(),
        fetchTopicosStats(),
      ]);
    } catch (error) {
      console.error("Erro ao buscar relatórios:", error);
      toast.error("Erro ao carregar relatórios");
    } finally {
      setLoading(false);
    }
  };

  const fetchGlobalStats = async () => {
    try {
      const [alunosRes, aulasRes, matriculasRes, avaliacoesRes] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact" }).eq("role", "aluno"),
        supabase.from("aulas").select("id", { count: "exact" }),
        supabase.from("matriculas").select("*"),
        supabase.from("avaliacoes").select("nota"),
      ]);

      const matriculas = matriculasRes.data || [];
      const avaliacoes = avaliacoesRes.data || [];

      const matriculasConcluidas = matriculas.filter(m => m.status === "concluido").length;
      const taxaConclusao = matriculas.length > 0
        ? (matriculasConcluidas / matriculas.length) * 100
        : 0;

      const mediaSatisfacao = avaliacoes.length > 0
        ? avaliacoes.reduce((sum, a) => sum + a.nota, 0) / avaliacoes.length
        : 0;

      setGlobalStats({
        total_alunos: alunosRes.count || 0,
        total_aulas: aulasRes.count || 0,
        total_matriculas: matriculas.length,
        taxa_conclusao: taxaConclusao,
        media_satisfacao: mediaSatisfacao,
        tempo_medio_conclusao: 45, // dias - pode ser calculado dinamicamente
      });
    } catch (error) {
      console.error("Erro ao buscar stats globais:", error);
    }
  };

  const fetchReceitaStats = async () => {
    try {
      const { data: matriculas } = await supabase
        .from("matriculas")
        .select("created_at");

      const totalMatriculas = matriculas?.length || 0;
      const totalReceita = totalMatriculas * VALOR_ASSINATURA;

      // Calcular receita por mês (últimos 6 meses)
      const receitaPorMes = [];
      const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      const hoje = new Date();

      for (let i = 5; i >= 0; i--) {
        const mes = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
        const mesProx = new Date(hoje.getFullYear(), hoje.getMonth() - i + 1, 1);

        const matriculasMes = matriculas?.filter(m => {
          const data = new Date(m.created_at);
          return data >= mes && data < mesProx;
        }).length || 0;

        receitaPorMes.push({
          mes: meses[mes.getMonth()],
          receita: matriculasMes * VALOR_ASSINATURA,
        });
      }

      const receitaMesAtual = receitaPorMes[receitaPorMes.length - 1]?.receita || 0;
      const receitaMesAnterior = receitaPorMes[receitaPorMes.length - 2]?.receita || 1;
      const crescimento = ((receitaMesAtual - receitaMesAnterior) / receitaMesAnterior) * 100;

      setReceitaStats({
        total_receita: totalReceita,
        total_assinaturas: totalMatriculas,
        valor_assinatura: VALOR_ASSINATURA,
        receita_mes_atual: receitaMesAtual,
        crescimento_mes: crescimento,
        receita_por_mes: receitaPorMes,
      });
    } catch (error) {
      console.error("Erro ao buscar stats de receita:", error);
    }
  };

  const fetchAulasPopulares = async () => {
    try {
      const { data: aulas, error } = await supabase
        .from("aulas")
        .select("id, titulo")
        .limit(20);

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

          const matriculas = matriculasRes.count || 0;
          const receita = matriculas * VALOR_ASSINATURA;

          return {
            id: aula.id,
            titulo: aula.titulo,
            matriculas,
            media_avaliacoes: mediaAvaliacoes,
            total_avaliacoes: avaliacoes.length,
            receita,
          };
        })
      );

      aulasComStats.sort((a, b) => b.matriculas - a.matriculas);
      setAulasPopulares(aulasComStats.slice(0, 10));
    } catch (error) {
      console.error("Erro ao buscar aulas populares:", error);
    }
  };

  const fetchAlunosDesempenho = async () => {
    try {
      const { data: alunos, error } = await supabase
        .from("profiles")
        .select("id, nome_completo, email, last_sign_in_at")
        .eq("role", "aluno")
        .limit(30);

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
            data_ultimo_acesso: aluno.last_sign_in_at || "Nunca",
          };
        })
      );

      alunosComDesempenho.sort((a, b) => b.progresso_medio - a.progresso_medio);
      setAlunosDesempenho(alunosComDesempenho.slice(0, 15));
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

          const totalMatriculas = matriculasRes.count || 0;
          const receita = totalMatriculas * VALOR_ASSINATURA;

          return {
            nome: topico.nome,
            total_aulas: aulas?.length || 0,
            total_matriculas: totalMatriculas,
            media_avaliacoes: mediaAvaliacoes,
            receita,
          };
        })
      );

      setTopicosStats(topicosComStats);
    } catch (error) {
      console.error("Erro ao buscar stats de tópicos:", error);
    }
  };

  // Funções de exportação
  const exportToJSON = () => {
    const data = {
      data_geracao: new Date().toISOString(),
      estatisticas_globais: globalStats,
      receita: receitaStats,
      aulas_populares: aulasPopulares,
      desempenho_alunos: alunosDesempenho,
      topicos: topicosStats,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    saveAs(blob, `relatorio-${new Date().toISOString().split('T')[0]}.json`);
    toast.success("Relatório exportado em JSON");
  };

  const exportToXML = () => {
    const xmlData = `<?xml version="1.0" encoding="UTF-8"?>
<relatorio data="${new Date().toISOString()}">
  <estatisticas_globais>
    <total_alunos>${globalStats.total_alunos}</total_alunos>
    <total_aulas>${globalStats.total_aulas}</total_aulas>
    <total_matriculas>${globalStats.total_matriculas}</total_matriculas>
    <taxa_conclusao>${globalStats.taxa_conclusao.toFixed(2)}</taxa_conclusao>
  </estatisticas_globais>
  <receita>
    <total>${receitaStats.total_receita.toFixed(2)}</total>
    <assinaturas>${receitaStats.total_assinaturas}</assinaturas>
    <valor_assinatura>${VALOR_ASSINATURA.toFixed(2)}</valor_assinatura>
  </receita>
  <aulas_populares>
    ${aulasPopulares.map(aula => `
    <aula>
      <titulo>${aula.titulo}</titulo>
      <matriculas>${aula.matriculas}</matriculas>
      <media_avaliacoes>${aula.media_avaliacoes.toFixed(2)}</media_avaliacoes>
      <receita>${aula.receita.toFixed(2)}</receita>
    </aula>`).join('')}
  </aulas_populares>
</relatorio>`;

    const blob = new Blob([xmlData], { type: "application/xml" });
    saveAs(blob, `relatorio-${new Date().toISOString().split('T')[0]}.xml`);
    toast.success("Relatório exportado em XML");
  };

  const exportToCSV = () => {
    let csv = "RELATÓRIO DE ANÁLISE - SYNTHAX PATHFINDER\n\n";

    csv += "ESTATÍSTICAS GLOBAIS\n";
    csv += "Total de Alunos,Total de Aulas,Total de Matrículas,Taxa de Conclusão\n";
    csv += `${globalStats.total_alunos},${globalStats.total_aulas},${globalStats.total_matriculas},${globalStats.taxa_conclusao.toFixed(2)}%\n\n`;

    csv += "RECEITA\n";
    csv += "Total Receita,Total Assinaturas,Valor Assinatura,Receita Mês Atual\n";
    csv += `R$ ${receitaStats.total_receita.toFixed(2)},${receitaStats.total_assinaturas},R$ ${VALOR_ASSINATURA.toFixed(2)},R$ ${receitaStats.receita_mes_atual.toFixed(2)}\n\n`;

    csv += "AULAS POPULARES\n";
    csv += "Título,Matrículas,Média Avaliações,Receita\n";
    aulasPopulares.forEach(aula => {
      csv += `"${aula.titulo}",${aula.matriculas},${aula.media_avaliacoes.toFixed(2)},R$ ${aula.receita.toFixed(2)}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `relatorio-${new Date().toISOString().split('T')[0]}.csv`);
    toast.success("Relatório exportado em CSV");
  };

  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // Sheet 1: Estatísticas Globais
    const wsGlobal = XLSX.utils.json_to_sheet([
      {
        "Total Alunos": globalStats.total_alunos,
        "Total Aulas": globalStats.total_aulas,
        "Total Matrículas": globalStats.total_matriculas,
        "Taxa Conclusão (%)": globalStats.taxa_conclusao.toFixed(2),
        "Média Satisfação": globalStats.media_satisfacao.toFixed(2),
      }
    ]);
    XLSX.utils.book_append_sheet(wb, wsGlobal, "Estatísticas Globais");

    // Sheet 2: Receita
    const wsReceita = XLSX.utils.json_to_sheet([
      {
        "Total Receita": `R$ ${receitaStats.total_receita.toFixed(2)}`,
        "Total Assinaturas": receitaStats.total_assinaturas,
        "Valor Assinatura": `R$ ${VALOR_ASSINATURA.toFixed(2)}`,
        "Receita Mês Atual": `R$ ${receitaStats.receita_mes_atual.toFixed(2)}`,
        "Crescimento (%)": receitaStats.crescimento_mes.toFixed(2),
      }
    ]);
    XLSX.utils.book_append_sheet(wb, wsReceita, "Receita");

    // Sheet 3: Aulas Populares
    const wsAulas = XLSX.utils.json_to_sheet(
      aulasPopulares.map((aula, i) => ({
        "Ranking": i + 1,
        "Título": aula.titulo,
        "Matrículas": aula.matriculas,
        "Avaliações": aula.total_avaliacoes,
        "Média": aula.media_avaliacoes.toFixed(2),
        "Receita": `R$ ${aula.receita.toFixed(2)}`,
      }))
    );
    XLSX.utils.book_append_sheet(wb, wsAulas, "Aulas Populares");

    // Sheet 4: Desempenho Alunos
    const wsAlunos = XLSX.utils.json_to_sheet(
      alunosDesempenho.map((aluno, i) => ({
        "Ranking": i + 1,
        "Nome": aluno.nome_completo,
        "Email": aluno.email,
        "Matrículas": aluno.aulas_matriculadas,
        "Concluídas": aluno.aulas_concluidas,
        "Progresso (%)": aluno.progresso_medio.toFixed(2),
        "Média Notas": aluno.media_notas.toFixed(2),
      }))
    );
    XLSX.utils.book_append_sheet(wb, wsAlunos, "Desempenho Alunos");

    XLSX.writeFile(wb, `relatorio-${new Date().toISOString().split('T')[0]}.xlsx`);
    toast.success("Relatório exportado em Excel");
  };

  const exportToPDF = async () => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();

    // Título
    pdf.setFontSize(20);
    pdf.setTextColor(37, 99, 235);
    pdf.text("RELATÓRIO COMPLETO - SYNTHAX PATHFINDER", pageWidth / 2, 20, { align: "center" });

    pdf.setFontSize(10);
    pdf.setTextColor(100);
    pdf.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, pageWidth / 2, 28, { align: "center" });

    let yPos = 40;

    // Estatísticas Globais
    pdf.setFontSize(14);
    pdf.setTextColor(0);
    pdf.text("Estatísticas Globais", 14, yPos);
    yPos += 10;

    autoTable(pdf, {
      startY: yPos,
      head: [['Métrica', 'Valor']],
      body: [
        ['Total de Alunos', globalStats.total_alunos.toString()],
        ['Total de Aulas', globalStats.total_aulas.toString()],
        ['Total de Matrículas', globalStats.total_matriculas.toString()],
        ['Taxa de Conclusão', `${globalStats.taxa_conclusao.toFixed(2)}%`],
        ['Média de Satisfação', globalStats.media_satisfacao.toFixed(2)],
      ],
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
    });

    yPos = (pdf as any).lastAutoTable.finalY + 15;

    // Receita
    pdf.setFontSize(14);
    pdf.text("Receita e Assinaturas", 14, yPos);
    yPos += 10;

    autoTable(pdf, {
      startY: yPos,
      head: [['Métrica', 'Valor']],
      body: [
        ['Total de Receita', `R$ ${receitaStats.total_receita.toFixed(2)}`],
        ['Total de Assinaturas', receitaStats.total_assinaturas.toString()],
        ['Valor por Assinatura', `R$ ${VALOR_ASSINATURA.toFixed(2)}`],
        ['Receita Mês Atual', `R$ ${receitaStats.receita_mes_atual.toFixed(2)}`],
        ['Crescimento Mensal', `${receitaStats.crescimento_mes.toFixed(2)}%`],
      ],
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] },
    });

    // Nova página para aulas
    pdf.addPage();
    yPos = 20;

    pdf.setFontSize(14);
    pdf.text("Top 10 Aulas Mais Populares", 14, yPos);
    yPos += 10;

    autoTable(pdf, {
      startY: yPos,
      head: [['#', 'Título', 'Matrículas', 'Média', 'Receita']],
      body: aulasPopulares.map((aula, i) => [
        (i + 1).toString(),
        aula.titulo.substring(0, 40),
        aula.matriculas.toString(),
        aula.media_avaliacoes.toFixed(1),
        `R$ ${aula.receita.toFixed(2)}`,
      ]),
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] },
    });

    pdf.save(`relatorio-${new Date().toISOString().split('T')[0]}.pdf`);
    toast.success("Relatório exportado em PDF");
  };

  const exportToTXT = () => {
    let txt = "═══════════════════════════════════════════════════════════\n";
    txt += "     RELATÓRIO COMPLETO - SYNTHAX PATHFINDER\n";
    txt += `     Gerado em: ${new Date().toLocaleString('pt-BR')}\n`;
    txt += "═══════════════════════════════════════════════════════════\n\n";

    txt += "ESTATÍSTICAS GLOBAIS\n";
    txt += "─────────────────────────────────────────────────────────\n";
    txt += `Total de Alunos: ${globalStats.total_alunos}\n`;
    txt += `Total de Aulas: ${globalStats.total_aulas}\n`;
    txt += `Total de Matrículas: ${globalStats.total_matriculas}\n`;
    txt += `Taxa de Conclusão: ${globalStats.taxa_conclusao.toFixed(2)}%\n`;
    txt += `Média de Satisfação: ${globalStats.media_satisfacao.toFixed(2)}/5.0\n\n`;

    txt += "RECEITA E FINANCEIRO\n";
    txt += "─────────────────────────────────────────────────────────\n";
    txt += `Total de Receita: R$ ${receitaStats.total_receita.toFixed(2)}\n`;
    txt += `Total de Assinaturas: ${receitaStats.total_assinaturas}\n`;
    txt += `Valor por Assinatura: R$ ${VALOR_ASSINATURA.toFixed(2)}\n`;
    txt += `Receita Mês Atual: R$ ${receitaStats.receita_mes_atual.toFixed(2)}\n`;
    txt += `Crescimento Mensal: ${receitaStats.crescimento_mes.toFixed(2)}%\n\n`;

    txt += "TOP 10 AULAS MAIS POPULARES\n";
    txt += "─────────────────────────────────────────────────────────\n";
    aulasPopulares.forEach((aula, i) => {
      txt += `${i + 1}. ${aula.titulo}\n`;
      txt += `   Matrículas: ${aula.matriculas} | Média: ${aula.media_avaliacoes.toFixed(1)}/5.0\n`;
      txt += `   Receita: R$ ${aula.receita.toFixed(2)}\n\n`;
    });

    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `relatorio-${new Date().toISOString().split('T')[0]}.txt`);
    toast.success("Relatório exportado em TXT");
  };

  const exportToDOC = () => {
    // Simular formato DOC usando HTML
    let html = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Relatório</title></head>
      <body>
        <h1 style="color: #2563eb;">RELATÓRIO COMPLETO - SYNTHAX PATHFINDER</h1>
        <p>Gerado em: ${new Date().toLocaleString('pt-BR')}</p>

        <h2>Estatísticas Globais</h2>
        <table border="1" cellpadding="5" cellspacing="0">
          <tr><td><b>Total de Alunos</b></td><td>${globalStats.total_alunos}</td></tr>
          <tr><td><b>Total de Aulas</b></td><td>${globalStats.total_aulas}</td></tr>
          <tr><td><b>Total de Matrículas</b></td><td>${globalStats.total_matriculas}</td></tr>
          <tr><td><b>Taxa de Conclusão</b></td><td>${globalStats.taxa_conclusao.toFixed(2)}%</td></tr>
        </table>

        <h2>Receita</h2>
        <table border="1" cellpadding="5" cellspacing="0">
          <tr><td><b>Total de Receita</b></td><td>R$ ${receitaStats.total_receita.toFixed(2)}</td></tr>
          <tr><td><b>Valor por Assinatura</b></td><td>R$ ${VALOR_ASSINATURA.toFixed(2)}</td></tr>
          <tr><td><b>Total de Assinaturas</b></td><td>${receitaStats.total_assinaturas}</td></tr>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    saveAs(blob, `relatorio-${new Date().toISOString().split('T')[0]}.doc`);
    toast.success("Relatório exportado em DOC");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Carregando relatórios detalhados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" ref={reportRef}>
      {/* Header com KPIs Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-100">Receita Total</p>
                <p className="text-3xl font-bold mt-2">
                  R$ {receitaStats.total_receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-blue-100 mt-2 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  {receitaStats.crescimento_mes.toFixed(1)}% este mês
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                <DollarSign className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-100">Assinaturas Ativas</p>
                <p className="text-3xl font-bold mt-2">{receitaStats.total_assinaturas}</p>
                <p className="text-xs text-green-100 mt-2">R$ {VALOR_ASSINATURA.toFixed(2)} cada</p>
              </div>
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                <Users className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-100">Taxa de Conclusão</p>
                <p className="text-3xl font-bold mt-2">{globalStats.taxa_conclusao.toFixed(1)}%</p>
                <p className="text-xs text-purple-100 mt-2">{globalStats.total_matriculas} matrículas</p>
              </div>
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                <Award className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-100">Satisfação Média</p>
                <p className="text-3xl font-bold mt-2">{globalStats.media_satisfacao.toFixed(1)}/5.0</p>
                <p className="text-xs text-orange-100 mt-2">{globalStats.total_alunos} alunos ativos</p>
              </div>
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur">
                <Star className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Botões de Exportação */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-blue-600" />
                Exportar Relatório
              </CardTitle>
              <CardDescription>
                Baixe o relatório completo em diversos formatos
              </CardDescription>
            </div>
            <Button
              onClick={fetchRelatorios}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Atualizar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            <Button onClick={exportToPDF} className="gap-2" variant="outline">
              <FileText className="h-4 w-4 text-red-600" />
              PDF
            </Button>
            <Button onClick={exportToExcel} className="gap-2" variant="outline">
              <FileSpreadsheet className="h-4 w-4 text-green-600" />
              Excel
            </Button>
            <Button onClick={exportToCSV} className="gap-2" variant="outline">
              <FileSpreadsheet className="h-4 w-4 text-blue-600" />
              CSV
            </Button>
            <Button onClick={exportToJSON} className="gap-2" variant="outline">
              <FileJson className="h-4 w-4 text-yellow-600" />
              JSON
            </Button>
            <Button onClick={exportToXML} className="gap-2" variant="outline">
              <FileCode className="h-4 w-4 text-purple-600" />
              XML
            </Button>
            <Button onClick={exportToTXT} className="gap-2" variant="outline">
              <FileText className="h-4 w-4 text-gray-600" />
              TXT
            </Button>
            <Button onClick={exportToDOC} className="gap-2" variant="outline">
              <FileText className="h-4 w-4 text-blue-700" />
              DOC
            </Button>
            <Button onClick={exportToDOC} className="gap-2" variant="outline">
              <FileText className="h-4 w-4 text-blue-800" />
              DOCX
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs para diferentes visualizações */}
      <Tabs defaultValue="geral" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="geral">Visão Geral</TabsTrigger>
          <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
          <TabsTrigger value="aulas">Aulas</TabsTrigger>
          <TabsTrigger value="alunos">Alunos</TabsTrigger>
        </TabsList>

        <TabsContent value="geral" className="space-y-6">
          {/* Gráfico de Receita por Mês */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Evolução de Receita
              </CardTitle>
              <CardDescription>Receita mensal nos últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={receitaStats.receita_por_mes}>
                  <defs>
                    <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="mes" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    formatter={(value: any) => [`R$ ${value.toFixed(2)}`, 'Receita']}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="receita"
                    stroke="#2563eb"
                    fillOpacity={1}
                    fill="url(#colorReceita)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Distribuição por Tópico */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-green-600" />
                Distribuição de Matrículas por Tópico
              </CardTitle>
              <CardDescription>Popularidade dos tópicos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={topicosStats}
                      dataKey="total_matriculas"
                      nameKey="nome"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {topicosStats.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>

                <div className="space-y-3">
                  {topicosStats.map((topico, index) => (
                    <div key={topico.nome} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium text-sm">{topico.nome}</span>
                      </div>
                      <Badge variant="secondary">{topico.total_matriculas} matrículas</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financeiro" className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Detalhamento Financeiro</CardTitle>
              <CardDescription>Análise completa de receitas e assinaturas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Resumo Financeiro</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="text-gray-700">Receita Total:</span>
                        <span className="text-xl font-bold text-blue-600">
                          R$ {receitaStats.total_receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                        <span className="text-gray-700">Receita Mês Atual:</span>
                        <span className="text-xl font-bold text-green-600">
                          R$ {receitaStats.receita_mes_atual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                        <span className="text-gray-700">Valor Assinatura:</span>
                        <span className="text-xl font-bold text-purple-600">
                          R$ {VALOR_ASSINATURA.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg">
                        <span className="text-gray-700">Total Assinaturas:</span>
                        <span className="text-xl font-bold text-orange-600">
                          {receitaStats.total_assinaturas}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Receita por Tópico</h3>
                    <div className="space-y-2">
                      {topicosStats
                        .sort((a, b) => b.receita - a.receita)
                        .map((topico, index) => (
                          <div key={topico.nome} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{topico.nome}</span>
                              <span className="text-green-600 font-bold">
                                R$ {topico.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                              </span>
                            </div>
                            <Progress
                              value={(topico.receita / receitaStats.total_receita) * 100}
                              className="h-2"
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="aulas" className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                Top 10 Aulas Mais Populares
              </CardTitle>
              <CardDescription>
                Ranking das aulas com maior número de matrículas e receita gerada
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="w-12 font-bold">#</TableHead>
                      <TableHead className="font-bold">Título da Aula</TableHead>
                      <TableHead className="text-center font-bold">Matrículas</TableHead>
                      <TableHead className="text-center font-bold">Avaliações</TableHead>
                      <TableHead className="text-center font-bold">Média</TableHead>
                      <TableHead className="text-right font-bold">Receita Gerada</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aulasPopulares.map((aula, index) => (
                      <TableRow key={aula.id} className="hover:bg-gray-50">
                        <TableCell className="font-bold text-gray-600">
                          {index + 1}
                        </TableCell>
                        <TableCell className="font-medium">{aula.titulo}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            {aula.matriculas}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center text-gray-600">
                          {aula.total_avaliacoes}
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">
                              {aula.media_avaliacoes.toFixed(1)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-bold text-green-600">
                            R$ {aula.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Estatísticas por Tópico */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-green-600" />
                Estatísticas Detalhadas por Tópico
              </CardTitle>
              <CardDescription>
                Análise completa de engajamento e receita por tópico
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-bold">Tópico</TableHead>
                      <TableHead className="text-center font-bold">Total Aulas</TableHead>
                      <TableHead className="text-center font-bold">Matrículas</TableHead>
                      <TableHead className="text-center font-bold">Média Avaliações</TableHead>
                      <TableHead className="text-right font-bold">Receita</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topicosStats.map((topico) => (
                      <TableRow key={topico.nome} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{topico.nome}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline">{topico.total_aulas}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className="bg-blue-600">{topico.total_matriculas}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {topico.media_avaliacoes > 0 ? (
                            <div className="flex items-center justify-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{topico.media_avaliacoes.toFixed(1)}</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-bold text-green-600">
                            R$ {topico.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alunos" className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Top 15 Alunos por Desempenho
              </CardTitle>
              <CardDescription>
                Ranking dos alunos com melhor progresso e engajamento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="w-12 font-bold">#</TableHead>
                      <TableHead className="font-bold">Aluno</TableHead>
                      <TableHead className="text-center font-bold">Matrículas</TableHead>
                      <TableHead className="text-center font-bold">Concluídas</TableHead>
                      <TableHead className="font-bold">Progresso</TableHead>
                      <TableHead className="text-right font-bold">Média Notas</TableHead>
                      <TableHead className="text-right font-bold">Último Acesso</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {alunosDesempenho.map((aluno, index) => (
                      <TableRow key={aluno.id} className="hover:bg-gray-50">
                        <TableCell className="font-bold text-gray-600">
                          {index + 1}
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{aluno.nome_completo}</div>
                            <div className="text-xs text-gray-500">{aluno.email}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="secondary">{aluno.aulas_matriculadas}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            {aluno.aulas_concluidas}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={aluno.progresso_medio} className="h-2 flex-1" />
                            <span className="text-sm font-medium min-w-[3rem]">
                              {aluno.progresso_medio.toFixed(0)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-blue-600">
                            {aluno.media_notas > 0 ? aluno.media_notas.toFixed(1) : "-"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right text-xs text-gray-500">
                          {aluno.data_ultimo_acesso !== "Nunca"
                            ? new Date(aluno.data_ultimo_acesso).toLocaleDateString('pt-BR')
                            : "Nunca"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
