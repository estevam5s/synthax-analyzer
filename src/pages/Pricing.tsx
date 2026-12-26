import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Loader2 } from "lucide-react";

interface Plan {
  slug: string; name: string; description: string; billing_type: string;
  monthly_price: number; yearly_price: number; highlight: boolean; sort_order: number;
  cta: string; features: string[];
}

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export default function Pricing() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    supabase.from("plans").select("*").order("sort_order").then(({ data }) => {
      setPlans((data || []) as Plan[]);
      setLoading(false);
    });
    supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
  }, []);

  const go = (p: Plan) => {
    if (p.billing_type === "free") { navigate(authed ? "/dashboard" : "/auth"); return; }
    navigate(authed ? "/assinar" : "/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="secondary" className="mb-4">Planos & Preços</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Planos que crescem com a sua sala de aula</h1>
          <p className="text-muted-foreground">
            Comece grátis e faça upgrade quando precisar. No plano anual você ganha <strong>2 meses grátis</strong>.
            Cobrança por capacidade pedagógica — sem limite de armazenamento.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-10">
          <span className={cycle === "monthly" ? "font-semibold" : "text-muted-foreground"}>Mensal</span>
          <button onClick={() => setCycle(cycle === "monthly" ? "yearly" : "monthly")} className="relative w-14 h-7 rounded-full bg-primary/20" aria-label="Alternar ciclo">
            <span className={`absolute top-1 left-1 size-5 rounded-full bg-primary transition-transform ${cycle === "yearly" ? "translate-x-7" : ""}`} />
          </button>
          <span className={cycle === "yearly" ? "font-semibold" : "text-muted-foreground"}>Anual <Badge variant="secondary" className="ml-1">2 meses grátis</Badge></span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="size-8 animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {plans.map((p) => {
              const price = p.billing_type === "free" ? 0 : cycle === "yearly" ? p.yearly_price : p.monthly_price;
              return (
                <div key={p.slug} className={`relative flex flex-col rounded-2xl border bg-card p-6 ${p.highlight ? "border-primary border-2 shadow-xl" : ""}`}>
                  {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge className="gap-1"><Star className="size-3" /> Mais popular</Badge></div>}
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 min-h-[40px]">{p.description}</p>
                  <div className="mt-4 mb-5">
                    <span className="text-4xl font-bold">{p.billing_type === "free" ? "Grátis" : fmt(price)}</span>
                    {p.billing_type !== "free" && <span className="text-muted-foreground">/{cycle === "yearly" ? "ano" : "mês"}</span>}
                  </div>
                  <ul className="space-y-2.5 text-sm flex-1 mb-6">
                    {(p.features || []).map((f, i) => (
                      <li key={i} className="flex items-start gap-2"><Check className="size-4 text-primary shrink-0 mt-0.5" /><span>{f}</span></li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={p.highlight ? "default" : "outline"} onClick={() => go(p)}>{p.cta || "Assinar"}</Button>
                </div>
              );
            })}
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground mt-10">
          Pagamento seguro via Stripe · 7 dias de teste nos planos pagos · reembolso em até 7 dias · cancele quando quiser.
        </p>
      </div>
    </div>
  );
}
