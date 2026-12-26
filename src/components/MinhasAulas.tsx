import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Award } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { AvaliarAula } from "./AvaliarAula";

interface Matricula {
  id: string;
  status: string;
  progresso: number;
  created_at: string;
  aulas: {
    id: string;
    titulo: string;
    descricao: string;
    nivel_dificuldade: string;
    duracao_minutos: number;
    topicos: {
      nome: string;
    };
  };
}

export const MinhasAulas = () => {
  const { profile } = useAuth();
  const [matriculas, setMatriculas] = useState<Matricula[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"todos" | "em_andamento" | "concluido">("todos");

  useEffect(() => {
    if (profile?.id) {
      fetchMatriculas();
    }
  }, [profile?.id]);

  const fetchMatriculas = async () => {
    try {
      const { data, error } = await supabase
        .from("matriculas")
        .select(`
          id,
          status,
          progresso,
          created_at,
          aulas (
            id,
            titulo,
            descricao,
            nivel_dificuldade,
            duracao_minutos,
            topicos (
              nome
            )
          )
        `)
        .eq("aluno_id", profile!.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMatriculas(data || []);
    } catch (error) {
      console.error("Erro ao buscar matrículas:", error);
    } finally {
      setLoading(false);
    }
  };

  const matriculasFiltradas = matriculas.filter((m) => {
    if (filter === "todos") return true;
    if (filter === "em_andamento")
      return m.status === "matriculado" || m.status === "em_andamento";
    if (filter === "concluido") return m.status === "concluido";
    return true;
  });

  const getStatusBadge = (status: string) => {
    const badges = {
      matriculado: <Badge variant="secondary">Matriculado</Badge>,
      em_andamento: <Badge variant="default">Em Andamento</Badge>,
      concluido: <Badge variant="outline" className="bg-green-50">Concluído</Badge>,
      cancelado: <Badge variant="destructive">Cancelado</Badge>,
    };
    return badges[status as keyof typeof badges] || <Badge>{status}</Badge>;
  };

  const getDifficultyColor = (nivel: string) => {
    const colors = {
      iniciante: "text-green-600 bg-green-50",
      intermediario: "text-yellow-600 bg-yellow-50",
      avancado: "text-red-600 bg-red-50",
    };
    return colors[nivel as keyof typeof colors] || "";
  };

  if (loading) {
    return <div className="text-center py-8">Carregando suas aulas...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 mb-4">
        <Button
          variant={filter === "todos" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("todos")}
        >
          Todas ({matriculas.length})
        </Button>
        <Button
          variant={filter === "em_andamento" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("em_andamento")}
        >
          Em Andamento (
          {
            matriculas.filter(
              (m) => m.status === "matriculado" || m.status === "em_andamento"
            ).length
          }
          )
        </Button>
        <Button
          variant={filter === "concluido" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("concluido")}
        >
          Concluídas ({matriculas.filter((m) => m.status === "concluido").length})
        </Button>
      </div>

      {matriculasFiltradas.length === 0 ? (
        <Card>
          <CardContent className="py-8">
            <div className="text-center text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma aula encontrada</p>
              <Link to="/dashboard/aluno/explorar-cursos">
                <Button className="mt-4">Explorar Cursos</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {matriculasFiltradas.map((matricula) => (
            <Card key={matricula.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className={getDifficultyColor(matricula.aulas.nivel_dificuldade)}>
                    {matricula.aulas.nivel_dificuldade}
                  </Badge>
                  {getStatusBadge(matricula.status)}
                </div>
                <CardTitle className="text-lg">{matricula.aulas.titulo}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {matricula.aulas.descricao}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{matricula.aulas.topicos?.nome}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{matricula.aulas.duracao_minutos} min</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progresso</span>
                    <span className="font-medium">{matricula.progresso}%</span>
                  </div>
                  <Progress value={matricula.progresso} className="h-2" />
                </div>

                <div className="flex gap-2">
                  <Link to={`/dashboard/aluno/aula/${matricula.aulas.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      {matricula.status === "concluido" ? "Revisar" : "Continuar"}
                    </Button>
                  </Link>
                  {matricula.status === "concluido" && (
                    <AvaliarAula
                      aulaId={matricula.aulas.id}
                      aulaTitle={matricula.aulas.titulo}
                      onAvaliacaoChange={fetchMatriculas}
                    />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
