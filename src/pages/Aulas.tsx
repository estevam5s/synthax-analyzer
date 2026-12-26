import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, LogOut, Clock, Star, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Topico {
  id: string;
  nome: string;
  descricao: string;
  icone: string | null;
}

interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  conteudo: string;
  nivel_dificuldade: "iniciante" | "intermediario" | "avancado";
  duracao_minutos: number | null;
  topicos: Topico;
}

const Aulas = () => {
  const { profile, signOut } = useAuth();
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAulas();
  }, []);

  const fetchAulas = async () => {
    try {
      const { data, error } = await supabase
        .from("aulas")
        .select(`
          id,
          titulo,
          descricao,
          conteudo,
          nivel_dificuldade,
          duracao_minutos,
          topicos:topico_id (
            id,
            nome,
            descricao,
            icone
          )
        `)
        .eq("ativa", true)
        .order("ordem");

      if (error) throw error;
      setAulas(data || []);
    } catch (error) {
      console.error("Erro ao buscar aulas:", error);
      toast.error("Erro ao carregar aulas");
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (nivel: string) => {
    switch (nivel) {
      case "iniciante":
        return "bg-success/10 text-success";
      case "intermediario":
        return "bg-warning/10 text-warning";
      case "avancado":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getDifficultyLabel = (nivel: string) => {
    switch (nivel) {
      case "iniciante":
        return "Iniciante";
      case "intermediario":
        return "Intermediário";
      case "avancado":
        return "Avançado";
      default:
        return nivel;
    }
  };

  // Extrai um preview do conteúdo markdown (primeiras linhas sem código)
  const getContentPreview = (conteudo: string, maxLength: number = 150): string => {
    // Remove blocos de código
    const semCodigo = conteudo.replace(/```[\s\S]*?```/g, "");
    // Remove headers markdown (#)
    const semHeaders = semCodigo.replace(/^#+\s+/gm, "");
    // Remove links e formatação
    const limpo = semHeaders.replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1").replace(/[*_`]/g, "");
    // Pega o primeiro parágrafo não vazio
    const paragrafos = limpo.split("\n\n").filter((p) => p.trim().length > 0);
    const preview = paragrafos[0] || limpo;
    // Limita o tamanho
    return preview.length > maxLength ? preview.substring(0, maxLength) + "..." : preview;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AlgoMaster</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/dashboard">
                <Button variant="outline" size="sm">Dashboard</Button>
              </Link>
              <span className="text-sm text-muted-foreground">
                {profile?.nome_completo}
              </span>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Aulas Disponíveis</h1>
          <p className="text-muted-foreground">
            Explore todo o conteúdo de algoritmos e complexidade
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando aulas...</p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aulas.map((aula) => (
              <Card key={aula.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={getDifficultyColor(aula.nivel_dificuldade)}>
                      {getDifficultyLabel(aula.nivel_dificuldade)}
                    </Badge>
                    {aula.duracao_minutos && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {aula.duracao_minutos}min
                      </div>
                    )}
                  </div>
                  <CardTitle className="line-clamp-2 text-lg">{aula.titulo}</CardTitle>
                  <CardDescription className="line-clamp-2 text-sm">
                    {aula.descricao}
                  </CardDescription>
                </CardHeader>

                {/* Preview do Conteúdo com Markdown */}
                <div className="px-6 pb-4">
                  <div className="bg-muted/30 rounded-lg p-4 border border-muted">
                    <div className="prose prose-sm max-w-none line-clamp-4 text-sm text-muted-foreground">
                      {getContentPreview(aula.conteudo, 200)}
                    </div>
                  </div>
                </div>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {aula.topicos?.nome || "Sem tópico"}
                    </span>
                    <Link to={`/aulas/${aula.id}`}>
                      <Button size="sm">Ver Aula</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!loading && aulas.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhuma aula disponível</h3>
            <p className="text-muted-foreground">
              As aulas serão adicionadas em breve.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Aulas;
