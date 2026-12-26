import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@13.10.0?target=deno";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
  apiVersion: "2023-10-16",
});

const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET")!;
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

serve(async (req) => {
  // Obter assinatura do header
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    console.error("❌ No signature found");
    return new Response(JSON.stringify({ error: "No signature" }), {
      status: 400,
    });
  }

  try {
    const body = await req.text();

    // Validar webhook usando método ASSÍNCRONO
    const event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      webhookSecret
    );

    console.log("📨 Webhook received:", event.type);

    // Processar diferentes tipos de eventos
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutComplete(session);
        break;
      }

      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await handlePaymentSuccess(paymentIntent);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdate(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaymentSuccess(invoice);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaymentFailed(invoice);
        break;
      }

      default:
        console.log(`⚠️  Unhandled event type: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("❌ Webhook error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
    });
  }
});

// Handler: Checkout completado
async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.user_id;
  if (!userId) {
    console.error("❌ No user_id in session metadata");
    return;
  }

  console.log("✅ Checkout completed for user:", userId);

  // Atualizar status para ativo
  await supabase
    .from("stripe_customers")
    .update({
      subscription_status: "active",
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId);

  // Atualizar perfil do professor (has_paid = true)
  await supabase
    .from("profiles")
    .update({
      has_paid: true,
    })
    .eq("id", userId);

  console.log("✅ User subscription activated and profile updated");
}

// Handler: Pagamento bem-sucedido
async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  const customerId = paymentIntent.customer as string;

  if (!customerId) {
    console.error("❌ No customer ID in payment intent");
    return;
  }

  // Buscar user_id pelo customer_id
  const { data: customer } = await supabase
    .from("stripe_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!customer) {
    console.error("❌ Customer not found in database");
    return;
  }

  console.log("💰 Payment succeeded for user:", customer.user_id);

  // Registrar pagamento no histórico
  await supabase.from("stripe_payments").insert({
    user_id: customer.user_id,
    stripe_payment_intent_id: paymentIntent.id,
    amount: paymentIntent.amount,
    currency: paymentIntent.currency,
    status: paymentIntent.status,
    payment_method: paymentIntent.payment_method as string,
    description: paymentIntent.description || "Payment for Premium Access",
  });

  console.log("✅ Payment recorded in database");
}

// Handler: Assinatura criada/atualizada
async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;

  const { data: customer } = await supabase
    .from("stripe_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!customer) {
    console.error("❌ Customer not found");
    return;
  }

  console.log("🔄 Subscription updated for user:", customer.user_id);

  await supabase
    .from("stripe_customers")
    .update({
      subscription_id: subscription.id,
      subscription_status: subscription.status,
      current_period_start: new Date(
        subscription.current_period_start * 1000
      ).toISOString(),
      current_period_end: new Date(
        subscription.current_period_end * 1000
      ).toISOString(),
      cancel_at_period_end: subscription.cancel_at_period_end,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", customer.user_id);

  console.log("✅ Subscription data updated");
}

// Handler: Assinatura cancelada
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;

  const { data: customer } = await supabase
    .from("stripe_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!customer) {
    console.error("❌ Customer not found");
    return;
  }

  console.log("❌ Subscription canceled for user:", customer.user_id);

  await supabase
    .from("stripe_customers")
    .update({
      subscription_status: "canceled",
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", customer.user_id);

  // Atualizar perfil do professor
  await supabase
    .from("profiles")
    .update({
      has_paid: false,
    })
    .eq("id", customer.user_id);

  console.log("✅ Subscription status updated to canceled");
}

// Handler: Pagamento de fatura bem-sucedido
async function handleInvoicePaymentSuccess(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;

  const { data: customer } = await supabase
    .from("stripe_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!customer) return;

  console.log("💰 Invoice payment succeeded for user:", customer.user_id);

  // Registrar pagamento da fatura
  if (invoice.payment_intent) {
    await supabase.from("stripe_payments").insert({
      user_id: customer.user_id,
      stripe_payment_intent_id: invoice.payment_intent as string,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      status: "succeeded",
      description: "Subscription payment",
    });
  }
}

// Handler: Falha no pagamento de fatura
async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;

  const { data: customer } = await supabase
    .from("stripe_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!customer) return;

  console.log("❌ Invoice payment failed for user:", customer.user_id);

  // Marcar como inadimplente
  await supabase
    .from("stripe_customers")
    .update({
      subscription_status: "past_due",
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", customer.user_id);
}
