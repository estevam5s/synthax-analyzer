import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AuthExperience from "@/components/auth-experience";

const HERO = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=80"; // código/dev

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");

  async function onLogin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return "E-mail ou senha incorretos.";
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
    navigate((prof as { role?: string } | null)?.role === "admin" ? "/dashboard" : "/dashboard/aluno");
  }

  async function onRegister({ name, email, password }: { name: string; email: string; password: string }) {
    const check = await fetch("/api/signup-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }).then((r) => r.json()).catch(() => ({ ok: true }));
    if (check && check.ok === false) return check.message || "Não foi possível criar a conta.";
    const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/dashboard`, data: { nome_completo: name, full_name: name } } });
    if (error || !data.user) return error?.message || "Erro ao criar conta.";
    try { await supabase.from("profiles").update({ nome_completo: name, role: "admin" }).eq("id", data.user.id); } catch { /* trigger */ }
    navigate("/dashboard");
  }

  async function onGoogle() {
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/dashboard` } });
  }

  return (
    <AuthExperience
      mode={mode}
      appName="Synthax"
      logoSrc="/brand-logo.png"
      siteUrl="/"
      heroImageSrc={HERO}
      heroTagline="Analise, entenda e melhore o seu código com IA."
      accent="#22d3ee"
      onLogin={onLogin}
      onRegister={onRegister}
      onGoogle={onGoogle}
      onSwitchMode={() => setMode((m) => (m === "login" ? "register" : "login"))}
    />
  );
}
