import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface AvaliarAulaProps {
  aulaId: string;
  aulaTitle: string;
  onAvaliacaoChange?: () => void;
}

export const AvaliarAula = ({
  aulaId,
  aulaTitle,
  onAvaliacaoChange,
}: AvaliarAulaProps) => {
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nota, setNota] = useState(0);
  const [hoveredNota, setHoveredNota] = useState(0);
  const [comentario, setComentario] = useState("");
  const [avaliacaoExistente, setAvaliacaoExistente] = useState<any>(null);

  useEffect(() => {
    if (open && profile?.id) {
      verificarAvaliacao();
    }
  }, [open, profile?.id]);

  const verificarAvaliacao = async () => {
    try {
      const { data } = await supabase
        .from("avaliacoes")
        .select("*")
        .eq("aluno_id", profile!.id)
        .eq("aula_id", aulaId)
        .single();

      if (data) {
        setAvaliacaoExistente(data);
        setNota(data.nota);
        setComentario(data.comentario || "");
      }
    } catch (error) {
      // Não há avaliação existente
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nota === 0) {
      toast.error("Por favor, selecione uma nota");
      return;
    }

    if (!profile?.id) {
      toast.error("Você precisa estar logado");
      return;
    }

    setLoading(true);
    try {
      // Verificar se está matriculado
      const { data: matricula } = await supabase
        .from("matriculas")
        .select("id")
        .eq("aluno_id", profile.id)
        .eq("aula_id", aulaId)
        .single();

      if (!matricula) {
        toast.error("Você precisa estar matriculado nesta aula para avaliá-la");
        return;
      }

      if (avaliacaoExistente) {
        // Atualizar avaliação existente
        const { error } = await supabase
          .from("avaliacoes")
          .update({
            nota,
            comentario,
          })
          .eq("id", avaliacaoExistente.id);

        if (error) throw error;
        toast.success("Avaliação atualizada com sucesso");
      } else {
        // Criar nova avaliação
        const { error } = await supabase.from("avaliacoes").insert([
          {
            aluno_id: profile.id,
            aula_id: aulaId,
            nota,
            comentario,
          },
        ]);

        if (error) throw error;
        toast.success("Avaliação enviada com sucesso");
      }

      setOpen(false);
      if (onAvaliacaoChange) {
        onAvaliacaoChange();
      }
    } catch (error) {
      console.error("Erro ao avaliar:", error);
      toast.error("Erro ao enviar avaliação");
    } finally {
      setLoading(false);
    }
  };

  const renderStars = () => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setNota(value)}
            onMouseEnter={() => setHoveredNota(value)}
            onMouseLeave={() => setHoveredNota(0)}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <Star
              className={`h-8 w-8 transition-colors ${
                value <= (hoveredNota || nota)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={avaliacaoExistente ? "outline" : "default"}>
          <Star className="h-4 w-4 mr-2" />
          {avaliacaoExistente ? "Editar Avaliação" : "Avaliar Aula"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {avaliacaoExistente ? "Editar Avaliação" : "Avaliar Aula"}
          </DialogTitle>
          <DialogDescription>{aulaTitle}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Nota</Label>
            <div className="mt-2">{renderStars()}</div>
            {nota > 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                {nota === 1 && "Muito ruim"}
                {nota === 2 && "Ruim"}
                {nota === 3 && "Regular"}
                {nota === 4 && "Bom"}
                {nota === 5 && "Excelente"}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="comentario">
              Comentário <span className="text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="comentario"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Compartilhe sua experiência com esta aula..."
              rows={4}
              className="mt-2"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading
                ? "Enviando..."
                : avaliacaoExistente
                ? "Atualizar"
                : "Enviar Avaliação"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
