import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

type Feedback = {
  id: number;
  name: string | null;
  email: string | null;
  type: string;
  message: string;
  page: string | null;
  created_at: string;
};

const TL: Record<string, string> = { sugestao: "Sugestão", elogio: "Elogio", critica: "Crítica", bug: "Problema", outro: "Outro" };
const TS: Record<string, string> = {
  sugestao: "bg-blue-500/15 text-blue-300",
  elogio: "bg-emerald-500/15 text-emerald-300",
  critica: "bg-amber-500/15 text-amber-300",
  bug: "bg-red-500/15 text-red-300",
  outro: "bg-slate-500/15 text-slate-300",
};

export default function AdminFeedback() {
  const { isAdmin, loading } = useAuth();
  const [items, setItems] = useState<Feedback[]>([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (loading || !isAdmin) return;
    supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(300)
      .then(({ data }) => {
        setItems((data ?? []) as Feedback[]);
        setBusy(false);
      });
  }, [loading, isAdmin]);

  if (loading) return null;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  const counts = items.reduce<Record<string, number>>((a, f) => { a[f.type] = (a[f.type] ?? 0) + 1; return a; }, {});

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-slate-100">
      <h1 className="text-2xl font-bold">Feedbacks dos usuários</h1>
      <p className="mt-1 text-sm text-slate-400">{items.length} mensagem(ns) recebida(s) pela landing page.</p>
      <div className="my-6 flex flex-wrap gap-2">
        {(["sugestao", "elogio", "critica", "bug"] as const).map((t) => (
          <span key={t} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${TS[t]}`}>
            {TL[t]} · {counts[t] ?? 0}
          </span>
        ))}
      </div>
      {busy ? (
        <p className="text-slate-400">Carregando...</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-slate-400">Nenhum feedback recebido ainda.</div>
      ) : (
        <div className="space-y-3">
          {items.map((f) => (
            <div key={f.id} className="rounded-xl border border-white/10 bg-slate-900 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${TS[f.type] ?? TS.outro}`}>{TL[f.type] ?? f.type}</span>
                <span className="text-sm font-medium">{f.name || "Anônimo"}</span>
                {f.email && <span className="text-xs text-slate-400">· {f.email}</span>}
                <span className="ml-auto text-xs text-slate-400">{new Date(f.created_at).toLocaleString("pt-BR")}</span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-200">{f.message}</p>
              {f.page && <p className="mt-2 text-[11px] text-slate-500">Origem: {f.page}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
