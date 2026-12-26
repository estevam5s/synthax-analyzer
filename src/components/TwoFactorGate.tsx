import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { APP_NAME, isAdminEmail, requestOtp, verifyOtp, saveProof, hasValidProof } from "@/lib/tfa";

// Overlay de 2FA (Telegram) para o admin. Não renderiza nada p/ outros usuários
// nem quando já há prova válida (12h). Camada aditiva: não altera o login existente.
export default function TwoFactorGate() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"loading" | "code">("loading");
  const [challenge, setChallenge] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let cancelled = false;
    const evaluate = async (email?: string | null) => {
      if (!isAdminEmail(email) || hasValidProof()) { if (!cancelled) setActive(false); return; }
      if (!cancelled) { setActive(true); setPhase("loading"); }
      const res = await requestOtp(email!);
      if (cancelled) return;
      if (res?.ok && res.challenge) { setChallenge(res.challenge); setPhase("code"); }
      else { saveProof("skip.skip"); setActive(false); } // gateway indisponível → não trava o admin
    };
    supabase.auth.getUser().then(({ data }) => evaluate(data.user?.email));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => evaluate(session?.user?.email));
    return () => { cancelled = true; sub.subscription.unsubscribe(); };
  }, []);

  if (!active) return null;

  const verify = async () => {
    if (code.length !== 6) return;
    setBusy(true);
    const r = await verifyOtp(challenge, code);
    setBusy(false);
    if (r?.ok && r.proof) { saveProof(r.proof); setActive(false); }
    else setMsg("Código inválido ou expirado.");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(2,6,23,0.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 380, background: "#111827", border: "1px solid #1f2937", borderRadius: 16, padding: 28, color: "#e5e7eb", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <h1 style={{ fontSize: 20, margin: 0 }}>🔐 Verificação em duas etapas</h1>
        <p style={{ color: "#9ca3af", fontSize: 14 }}>
          {phase === "loading" ? "Enviando código no seu Telegram…" : `Digite o código de 6 dígitos enviado no Telegram (@SecSaaS_Bot) — ${APP_NAME}.`}
        </p>
        {phase === "code" && (
          <>
            <input autoFocus inputMode="numeric" maxLength={6} value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && verify()}
              placeholder="••••••"
              style={{ width: "100%", marginTop: 12, padding: "12px", textAlign: "center", fontSize: 24, letterSpacing: "0.5em", background: "#0b0f17", border: "1px solid #374151", borderRadius: 10, color: "#fff" }} />
            <button onClick={verify} disabled={busy || code.length !== 6}
              style={{ width: "100%", marginTop: 14, padding: "12px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, fontWeight: 600, cursor: "pointer", opacity: busy || code.length !== 6 ? 0.5 : 1 }}>
              {busy ? "Validando…" : "Entrar com segurança"}
            </button>
            <button onClick={() => supabase.auth.signOut().then(() => setActive(false))}
              style={{ width: "100%", marginTop: 8, background: "none", border: "none", color: "#9ca3af", fontSize: 13, cursor: "pointer" }}>
              Sair
            </button>
          </>
        )}
        {msg && <p style={{ color: "#f87171", fontSize: 13, marginTop: 10 }}>{msg}</p>}
      </div>
    </div>
  );
}
