import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Brain, LogOut, Clock, Star, BookOpen, CheckCircle, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { MarkdownContent } from "@/components/MarkdownContent";

interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  conteudo: string;
  nivel_dificuldade: "iniciante" | "intermediario" | "avancado";
  duracao_minutos: number | null;
  video_url: string | null;
  topicos: {
    id: string;
    nome: string;
  };
}

const AulaDetail = () => {
  const { id } = useParams();
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [aula, setAula] = useState<Aula | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMatriculado, setIsMatriculado] = useState(false);
  const [avaliacao, setAvaliacao] = useState({ nota: 5, comentario: "" });
  const [hasAvaliacao, setHasAvaliacao] = useState(false);

  useEffect(() => {
    if (id) {
      fetchAula();
      checkMatricula();
      checkAvaliacao();
    }
  }, [id]);

  const fetchAula = async () => {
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
          video_url,
          topicos:topico_id (
            id,
            nome
          )
        `)
        .eq("id", id)
        .single();

      if (error) throw error;
      setAula(data);
    } catch (error) {
      console.error("Erro ao buscar aula:", error);
      toast.error("Erro ao carregar aula");
    } finally {
      setLoading(false);
    }
  };

  const checkMatricula = async () => {
    try {
      const { data } = await supabase
        .from("matriculas")
        .select("id")
        .eq("aluno_id", profile?.id)
        .eq("aula_id", id)
        .maybeSingle();

      setIsMatriculado(!!data);
    } catch (error) {
      console.error("Erro ao verificar matrícula:", error);
    }
  };

  const checkAvaliacao = async () => {
    try {
      const { data } = await supabase
        .from("avaliacoes")
        .select("nota, comentario")
        .eq("aluno_id", profile?.id)
        .eq("aula_id", id)
        .maybeSingle();

      if (data) {
        setHasAvaliacao(true);
        setAvaliacao({ nota: data.nota, comentario: data.comentario || "" });
      }
    } catch (error) {
      console.error("Erro ao verificar avaliação:", error);
    }
  };

  const handleMatricular = async () => {
    try {
      const { error } = await supabase.from("matriculas").insert({
        aluno_id: profile?.id,
        aula_id: id,
        status: "matriculado",
      });

      if (error) throw error;

      setIsMatriculado(true);
      toast.success("Matrícula realizada com sucesso!");
    } catch (error: any) {
      console.error("Erro ao matricular:", error);
      toast.error(error.message || "Erro ao realizar matrícula");
    }
  };

  const handleAvaliar = async () => {
    if (!isMatriculado) {
      toast.error("Você precisa estar matriculado para avaliar");
      return;
    }

    try {
      const { error } = await supabase.from("avaliacoes").upsert({
        aluno_id: profile?.id,
        aula_id: id,
        nota: avaliacao.nota,
        comentario: avaliacao.comentario,
      });

      if (error) throw error;

      setHasAvaliacao(true);
      toast.success("Avaliação enviada com sucesso!");
    } catch (error: any) {
      console.error("Erro ao avaliar:", error);
      toast.error(error.message || "Erro ao enviar avaliação");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando aula...</p>
        </div>
      </div>
    );
  }

  if (!aula) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Aula não encontrada</h2>
          <Link to="/aulas">
            <Button>Voltar para Aulas</Button>
          </Link>
        </div>
      </div>
    );
  }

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
              <Link to="/aulas">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Header da Aula */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="outline" className="text-sm px-3 py-1">
                {aula.topicos?.nome}
              </Badge>
              <Badge
                variant={
                  aula.nivel_dificuldade === 'iniciante'
                    ? 'default'
                    : aula.nivel_dificuldade === 'intermediario'
                    ? 'secondary'
                    : 'destructive'
                }
                className="text-sm px-3 py-1"
              >
                {aula.nivel_dificuldade === 'iniciante'
                  ? '🟢 Iniciante'
                  : aula.nivel_dificuldade === 'intermediario'
                  ? '🔵 Intermediário'
                  : '🔴 Avançado'}
              </Badge>
              {aula.duracao_minutos && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">{aula.duracao_minutos} minutos</span>
                </div>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {aula.titulo}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
              {aula.descricao}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {!isMatriculado ? (
                <Button onClick={handleMatricular} size="lg" className="gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Matricular-se nesta Aula
                </Button>
              ) : (
                <div className="flex items-center gap-2 px-4 py-2 bg-success/10 text-success rounded-lg border border-success/20">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Você está matriculado</span>
                </div>
              )}
            </div>
          </div>

          {/* Conteúdo */}
          <Card className="mb-8 border-primary/20 shadow-lg">
            <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Conteúdo da Aula</CardTitle>
              </div>
              <CardDescription className="mt-2">
                Leia atentamente e pratique os exemplos de código
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8 pb-8 px-6 md:px-8">
              <MarkdownContent content={aula.conteudo} />
            </CardContent>
          </Card>

          {/* Vídeo */}
          {aula.video_url && (
            <Card className="mb-8 border-primary/20 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-accent/5">
                <CardTitle className="text-2xl">Vídeo da Aula</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Player de vídeo aqui</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Avaliação */}
          {isMatriculado && (
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-warning/10 rounded-lg">
                    <Star className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Avaliar esta Aula</CardTitle>
                    <CardDescription className="mt-1">
                      {hasAvaliacao
                        ? "Você já avaliou esta aula. Você pode atualizar sua avaliação."
                        : "Ajude outros alunos compartilhando sua opinião"}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Nota (1-5 estrelas)
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((nota) => (
                      <button
                        key={nota}
                        onClick={() => setAvaliacao({ ...avaliacao, nota })}
                        className="transition-all hover:scale-110 focus:scale-110 focus:outline-none"
                      >
                        <Star
                          className={`h-10 w-10 transition-colors ${
                            nota <= avaliacao.nota
                              ? "fill-warning text-warning"
                              : "text-muted-foreground hover:text-warning/50"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Comentário (opcional)
                  </label>
                  <Textarea
                    value={avaliacao.comentario}
                    onChange={(e) =>
                      setAvaliacao({ ...avaliacao, comentario: e.target.value })
                    }
                    placeholder="Compartilhe sua experiência com esta aula..."
                    rows={5}
                    className="resize-none"
                  />
                </div>
                <Button onClick={handleAvaliar} size="lg" className="w-full">
                  {hasAvaliacao ? "Atualizar Avaliação" : "Enviar Avaliação"}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AulaDetail;
