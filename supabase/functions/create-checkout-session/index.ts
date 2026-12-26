import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@13.10.0?target=deno";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

// Inicializar Stripe com chave secreta
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
  apiVersion: "2023-10-16",
});

// Inicializar Supabase com service_role (acesso total)
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// CORS headers para permitir requisições do frontend
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  // Tratar preflight CORS
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Receber dados do frontend
  const { userId, email, priceId, successUrl, cancelUrl, plan, supportEmail } = await req.json();

    // Validar parâmetros obrigatórios
    if (!userId || !email || !priceId) {
      throw new Error("Missing required parameters: userId, email, or priceId");
    }

    console.log("🔍 Creating checkout session for user:", userId);

    // Buscar perfil do usuário (usado para logs / validações futuras)
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (profileError || !profile) {
      // Não bloquear pagamento por falta de perfil — apenas logar e prosseguir
      console.warn("Warning: user profile not found, proceeding with checkout");
    }

    // Verificar se usuário já tem customer_id no Stripe
    let customerId: string | null = null;

    const { data: existingCustomer } = await supabase
      .from("stripe_customers")
      .select("stripe_customer_id")
      .eq("user_id", userId)
      .single();

    if (existingCustomer?.stripe_customer_id) {
      customerId = existingCustomer.stripe_customer_id;
      console.log("✅ Existing Stripe customer found:", customerId);
    } else {
      // Criar novo cliente no Stripe
      const customer = await stripe.customers.create({
        email,
        metadata: { supabase_user_id: userId },
      });
      customerId = customer.id;
      console.log("✨ New Stripe customer created:", customerId);

      // Salvar no banco de dados
      await supabase.from("stripe_customers").upsert({
        user_id: userId,
        stripe_customer_id: customerId,
        subscription_status: "inactive",
      });
    }

    // Criar sessão de checkout no Stripe
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "payment", // Para pagamento único (use "subscription" para recorrente)
      success_url:
        successUrl ||
        `${req.headers.get("origin")}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${req.headers.get("origin")}/payment/required`,
      metadata: {
        user_id: userId, // IMPORTANTE: para identificar no webhook
        plan: plan || "pro",
        support_email: supportEmail || "support@algomaster.com",
      },
    });

    console.log("✅ Checkout session created:", session.id);

    // Retornar URL da sessão
    return new Response(
      JSON.stringify({
        sessionId: session.id,
        url: session.url, // URL para redirecionar o usuário
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("❌ Error creating checkout session:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "Failed to create checkout session",
      }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
