import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const PaymentRequired = () => {
  const [loading, setLoading] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(true);
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (!user) {
        navigate("/auth");
        return;
      }

      // Se for aluno, não precisa pagar
      if (profile?.role === "aluno") {
        navigate("/dashboard");
        return;
      }

      // Verificar se já pagou
      const { data, error } = await supabase
        .from("stripe_customers")
        .select("subscription_status")
        .eq("user_id", user.id)
        .single();

      if (!error && data?.subscription_status === "active") {
        toast.success("Pagamento já realizado!");
        navigate("/admin");
        return;
      }

      // Verificar através do campo has_paid
      if (profile?.has_paid) {
        toast.success("Pagamento já realizado!");
        navigate("/admin");
        return;
      }

      setCheckingPayment(false);
    };

    checkPaymentStatus();
  }, [user, profile, navigate]);

  const handlePayment = async () => {
    if (!user || !profile) {
      toast.error("Usuário não autenticado");
      return;
    }

    setLoading(true);

    try {
      const priceId = import.meta.env.VITE_STRIPE_PRICE_ID;

      if (!priceId) {
        throw new Error("Stripe Price ID não configurado");
      }

      // Chamar Edge Function para criar sessão de checkout
      const { data, error } = await supabase.functions.invoke(
        "create-checkout-session",
        {
          body: {
            userId: user.id,
            email: user.email,
            priceId: priceId,
            successUrl: `${window.location.origin}/payment/success`,
            cancelUrl: `${window.location.origin}/payment/required`,
          },
        }
      );

      if (error) throw error;

      // Redirecionar para Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("URL de checkout não encontrada");
      }
    } catch (error: any) {
      console.error("Erro ao criar sessão de pagamento:", error);
      toast.error(error.message || "Erro ao processar pagamento");
      setLoading(false);
    }
  };

  if (checkingPayment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Verificando status de pagamento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CreditCard className="h-12 w-12 text-primary mx-auto mb-4" />
          <CardTitle className="text-2xl">Pagamento Necessário</CardTitle>
          <CardDescription>
            Para ter acesso completo ao sistema como professor, é necessário realizar o pagamento.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-lg">Plano Professor</h3>

            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold">R$ 249,00</span>
              <span className="text-sm text-muted-foreground">Pagamento único</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-500 mt-0.5" />
                <p className="text-sm">Acesso completo ao sistema</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-500 mt-0.5" />
                <p className="text-sm">Geração ilimitada de chaves API para alunos</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-500 mt-0.5" />
                <p className="text-sm">Gerenciamento de alunos vinculados</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-500 mt-0.5" />
                <p className="text-sm">Acesso vitalício (sem renovação)</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-5 w-5 text-green-500 mt-0.5" />
                <p className="text-sm">Suporte técnico</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handlePayment}
              className="w-full"
              size="lg"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pagar R$ 249,00
                </>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              Pagamento seguro processado pelo Stripe
            </p>

            <Button
              variant="ghost"
              className="w-full"
              onClick={() => navigate("/auth")}
            >
              Voltar para login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentRequired;
