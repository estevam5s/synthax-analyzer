import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { UserPlus, CheckCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface MatricularAulaProps {
  aulaId: string;
  aulaTitle: string;
  jaMatriculado?: boolean;
  onMatriculaChange?: () => void;
}

export const MatricularAula = ({
  aulaId,
  aulaTitle,
  jaMatriculado = false,
  onMatriculaChange,
}: MatricularAulaProps) => {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [matriculado, setMatriculado] = useState(jaMatriculado);

  const handleMatricula = async () => {
    if (!profile?.id) {
      toast.error("Você precisa estar logado para se matricular");
      return;
    }

    setLoading(true);
    try {
      // Verificar se já está matriculado
      const { data: existente } = await supabase
        .from("matriculas")
        .select("id")
        .eq("aluno_id", profile.id)
        .eq("aula_id", aulaId)
        .single();

      if (existente) {
        toast.info("Você já está matriculado nesta aula");
        setMatriculado(true);
        return;
      }

      // Criar matrícula
      const { error } = await supabase.from("matriculas").insert([
        {
          aluno_id: profile.id,
          aula_id: aulaId,
          status: "matriculado",
          progresso: 0,
        },
      ]);

      if (error) throw error;

      toast.success(`Matrícula realizada com sucesso em: ${aulaTitle}`);
      setMatriculado(true);

      if (onMatriculaChange) {
        onMatriculaChange();
      }
    } catch (error) {
      console.error("Erro ao matricular:", error);
      toast.error("Erro ao realizar matrícula");
    } finally {
      setLoading(false);
    }
  };

  if (matriculado) {
    return (
      <Button variant="outline" disabled className="w-full">
        <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
        Matriculado
      </Button>
    );
  }

  return (
    <Button onClick={handleMatricula} disabled={loading} className="w-full">
      <UserPlus className="h-4 w-4 mr-2" />
      {loading ? "Matriculando..." : "Matricular-se"}
    </Button>
  );
};
