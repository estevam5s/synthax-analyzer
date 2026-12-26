import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    // Aguardar um pouco para o webhook processar
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
          <p className="text-lg font-medium">Processando seu pagamento...</p>
          <p className="text-sm text-muted-foreground">
            Aguarde enquanto confirmamos sua transação
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <CardTitle className="text-3xl">Pagamento Confirmado!</CardTitle>
          <CardDescription className="text-base">
            Seu pagamento foi processado com sucesso
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-6 space-y-2">
            <h3 className="font-semibold text-green-900 dark:text-green-100">
              Acesso Liberado
            </h3>
            <p className="text-sm text-green-800 dark:text-green-200">
              Você agora tem acesso completo ao sistema como professor. Você pode:
            </p>
            <ul className="text-sm text-green-800 dark:text-green-200 space-y-1 ml-4 list-disc">
              <li>Gerar chaves API para seus alunos</li>
              <li>Gerenciar todos os seus alunos</li>
              <li>Acessar todo o conteúdo educacional</li>
              <li>Acompanhar o progresso dos alunos</li>
            </ul>
          </div>

          {sessionId && (
            <div className="bg-muted rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold">ID da Transação:</span> {sessionId}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Guarde este ID para referência futura
              </p>
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={() => navigate("/admin")}
              className="w-full"
              size="lg"
            >
              Ir para Painel do Professor
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              onClick={() => navigate("/dashboard")}
              variant="outline"
              className="w-full"
            >
              Ir para Dashboard
            </Button>
          </div>

          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">
              Obrigado por se juntar à nossa plataforma!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentSuccess;
