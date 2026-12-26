import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Badge } from "@/components/ui/badge";
import { Copy, Plus, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

interface ApiKey {
  id: string;
  api_key: string;
  key_name: string;
  max_students: number | null;
  current_students: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
}

export const ApiKeysManager = () => {
  const { user } = useAuth();
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [maxStudents, setMaxStudents] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    loadApiKeys();
  }, []);

  const loadApiKeys = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("professor_api_keys")
        .select("*")
        .eq("professor_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setApiKeys(data || []);
    } catch (error: any) {
      toast.error("Erro ao carregar chaves API");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const generateApiKey = async () => {
    if (!user || !newKeyName.trim()) {
      toast.error("Nome da chave é obrigatório");
      return;
    }

    try {
      setLoading(true);

      // Gerar chave API usando a função do banco
      const { data: keyData, error: keyError } = await supabase.rpc(
        "generate_api_key"
      );

      if (keyError || !keyData) {
        throw new Error("Erro ao gerar chave API");
      }

      // Inserir nova chave
      const { error: insertError } = await supabase
        .from("professor_api_keys")
        .insert({
          professor_id: user.id,
          api_key: keyData,
          key_name: newKeyName.trim(),
          max_students: maxStudents,
          is_active: true,
        });

      if (insertError) throw insertError;

      toast.success("Chave API criada com sucesso!");
      setNewKeyName("");
      setMaxStudents(null);
      setIsDialogOpen(false);
      await loadApiKeys();
    } catch (error: any) {
      toast.error(error.message || "Erro ao criar chave API");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleKeyStatus = async (keyId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from("professor_api_keys")
        .update({ is_active: !currentStatus })
        .eq("id", keyId);

      if (error) throw error;

      toast.success(
        `Chave ${!currentStatus ? "ativada" : "desativada"} com sucesso`
      );
      await loadApiKeys();
    } catch (error: any) {
      toast.error("Erro ao atualizar chave");
      console.error(error);
    }
  };

  const deleteKey = async (keyId: string) => {
    if (!confirm("Tem certeza que deseja excluir esta chave?")) return;

    try {
      const { error } = await supabase
        .from("professor_api_keys")
        .delete()
        .eq("id", keyId);

      if (error) throw error;

      toast.success("Chave excluída com sucesso");
      await loadApiKeys();
    } catch (error: any) {
      toast.error("Erro ao excluir chave");
      console.error(error);
    }
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    toast.success("Chave copiada para a área de transferência!");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-sm text-muted-foreground">
              Carregando chaves API...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Chaves API</CardTitle>
            <CardDescription>
              Gere chaves API para que seus alunos possam se registrar no sistema
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nova Chave
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Gerar Nova Chave API</DialogTitle>
                <DialogDescription>
                  Crie uma nova chave API para seus alunos se registrarem
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="key-name">Nome da Chave</Label>
                  <Input
                    id="key-name"
                    placeholder="Ex: Turma 2025.1"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-students">
                    Limite de Alunos (opcional)
                  </Label>
                  <Input
                    id="max-students"
                    type="number"
                    placeholder="Deixe em branco para ilimitado"
                    value={maxStudents || ""}
                    onChange={(e) =>
                      setMaxStudents(
                        e.target.value ? parseInt(e.target.value) : null
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Defina o número máximo de alunos que podem usar esta chave
                  </p>
                </div>
              </div>
              <Button onClick={generateApiKey} disabled={loading}>
                Gerar Chave API
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {apiKeys.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <p>Nenhuma chave API criada ainda</p>
            <p className="text-sm mt-2">
              Clique em "Nova Chave" para criar sua primeira chave
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Chave API</TableHead>
                <TableHead>Alunos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Criada em</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiKeys.map((key) => (
                <TableRow key={key.id}>
                  <TableCell className="font-medium">{key.key_name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {key.api_key.substring(0, 20)}...
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(key.api_key)}
                      >
                        {copiedKey === key.api_key ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    {key.current_students}
                    {key.max_students ? ` / ${key.max_students}` : " / ∞"}
                  </TableCell>
                  <TableCell>
                    {key.is_active ? (
                      <Badge variant="default">Ativa</Badge>
                    ) : (
                      <Badge variant="secondary">Inativa</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(key.created_at).toLocaleDateString("pt-BR")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleKeyStatus(key.id, key.is_active)}
                      >
                        {key.is_active ? (
                          <X className="h-4 w-4" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteKey(key.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};
