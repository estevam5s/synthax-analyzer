import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Obter user_id da query string ou body
    let userId: string | null = null;

    if (req.method === "GET") {
      const url = new URL(req.url);
      userId = url.searchParams.get("userId");
    } else if (req.method === "POST") {
      const body = await req.json();
      userId = body.userId;
    }

    if (!userId) {
      throw new Error("Missing userId parameter");
    }

    // Buscar perfil do usuário
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role, has_paid")
      .eq("id", userId)
      .single();

    if (profileError || !profile) {
      throw new Error("User profile not found");
    }

    // Se for aluno, não precisa pagar
    if (profile.role === "aluno") {
      return new Response(
        JSON.stringify({
          hasAccess: true,
          status: "active",
          userType: "student",
          message: "Students have free access",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Se for professor/admin, verificar pagamento
    const { data, error } = await supabase
      .from("stripe_customers")
      .select("subscription_status")
      .eq("user_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      throw error;
    }

    // Verificar se tem acesso
    const hasAccess =
      profile.has_paid === true || data?.subscription_status === "active";

    return new Response(
      JSON.stringify({
        hasAccess,
        status: data?.subscription_status || "inactive",
        userType: "professor",
        message: hasAccess
          ? "Professor has paid access"
          : "Payment required for access",
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("❌ Error checking subscription:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
