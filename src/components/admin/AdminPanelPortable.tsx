"use client";
/* eslint-disable @next/next/no-img-element */
// Painel de administração PORTÁTIL (self-contained, inline-styled) — funciona em
// Next (App/Pages Router) e Vite sem depender do design system do app.
// Persistência de configuração: gateway central da VPS (/settings?app=<appName>).
// Mensagens/chat ao vivo: /support?app=<appName>. Métricas: best-effort no Supabase
// do app (degrada com elegância quando a tabela não existe).
import React, { useEffect, useMemo, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const GW = "https://saas-chat.ucpvkj.easypanel.host";

type Props = {
  appName: string;
  accent?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  homeUrl?: string;
  dashboardUrl?: string;
};

const SECTIONS: { id: string; label: string }[] = [
  { id: "", label: "Painel" },
  { id: "configuracoes", label: "Configuração do site" },
  { id: "marca", label: "Marca / Logo" },
  { id: "logs", label: "Logs do sistema" },
  { id: "avisos", label: "Avisos & Notificações" },
  { id: "newsletter", label: "Newsletter" },
  { id: "visitantes", label: "Visitantes" },
  { id: "saude", label: "Saúde da Plataforma" },
  { id: "ofertas", label: "Ofertas & Promoções" },
  { id: "recomendacoes", label: "Recomendações (NPS)" },
  { id: "ia", label: "Gerenciar IA" },
  { id: "seo", label: "SEO & Busca Google" },
  { id: "traducao", label: "Tradução do site" },
  { id: "clientes", label: "Clientes & receita" },
  { id: "trustmrr", label: "TrustMRR (verificado)" },
  { id: "taxas", label: "Taxas e custos" },
  { id: "banco", label: "Banco de dados" },
  { id: "moderacao", label: "Moderação" },
  { id: "mensagens", label: "Mensagens" },
  { id: "chat", label: "Chat ao vivo" },
];

// ---------- estilos base ----------
const S = {
  wrap: { display: "flex", minHeight: "100dvh", background: "#0b0e14", color: "#e6e9ef", fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" } as React.CSSProperties,
  aside: { width: 250, flexShrink: 0, background: "#0f131c", borderRight: "1px solid #1c2330", padding: 14, display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100dvh", overflowY: "auto" } as React.CSSProperties,
  main: { flex: 1, minWidth: 0, padding: "22px 24px" } as React.CSSProperties,
  card: { background: "#0f131c", border: "1px solid #1c2330", borderRadius: 14, padding: 18 } as React.CSSProperties,
  input: { width: "100%", background: "#0b0e14", border: "1px solid #24304a", borderRadius: 10, padding: "10px 12px", color: "#e6e9ef", fontSize: 14, outline: "none" } as React.CSSProperties,
  label: { fontSize: 12.5, color: "#93a1b8", marginBottom: 5, display: "block" } as React.CSSProperties,
};
function btn(accent: string, variant: "solid" | "ghost" = "solid"): React.CSSProperties {
  return variant === "solid"
    ? { background: accent, color: "#fff", border: 0, borderRadius: 10, padding: "9px 16px", fontSize: 14, fontWeight: 600, cursor: "pointer" }
    : { background: "transparent", color: "#93a1b8", border: "1px solid #24304a", borderRadius: 10, padding: "9px 16px", fontSize: 14, cursor: "pointer" };
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return <div style={S.card}><div style={{ fontSize: 12.5, color: "#93a1b8" }}>{label}</div><div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>{value}</div>{hint && <div style={{ fontSize: 11.5, color: "#6b7789", marginTop: 3 }}>{hint}</div>}</div>;
}
function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return <div style={{ ...S.card, marginBottom: 16 }}>{title && <h3 style={{ margin: "0 0 12px", fontSize: 15 }}>{title}</h3>}{children}</div>;
}
const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// ---------- persistência (VPS) ----------
function useConfig(appName: string) {
  const [cfg, setCfg] = useState<any>({});
  const [msg, setMsg] = useState("");
  useEffect(() => { (async () => { try { const r = await fetch(`${GW}/settings?app=${encodeURIComponent(appName)}`); const d = await r.json(); setCfg(d.config || {}); } catch { /* offline */ } })(); }, [appName]);
  const save = async (patch: any) => {
    const next = { ...cfg, ...patch }; setCfg(next); setMsg("Salvando...");
    try { const r = await fetch(`${GW}/settings`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ app: appName, config: next }) }); setMsg(r.ok ? "Salvo com sucesso." : "Falha ao salvar."); }
    catch { setMsg("Sem conexão com o servidor de configuração."); }
  };
  return { cfg, save, msg };
}

// consulta best-effort a uma tabela; retorna [] se não existir
async function tryRows(db: SupabaseClient | null, table: string, opts: { limit?: number; order?: string } = {}) {
  if (!db) return null;
  try {
    let q = db.from(table).select("*");
    if (opts.order) q = q.order(opts.order, { ascending: false });
    const { data, error } = await q.limit(opts.limit ?? 500);
    if (error) return null;
    return data || [];
  } catch { return null; }
}

export default function AdminPanelPortable({ appName, accent = "#4f46e5", supabaseUrl, supabaseAnonKey, homeUrl = "/", dashboardUrl = "/dashboard" }: Props) {
  const db = useMemo<SupabaseClient | null>(() => { try { return supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null; } catch { return null; } }, [supabaseUrl, supabaseAnonKey]);
  const [sec, setSec] = useState("");
  const [openNav, setOpenNav] = useState(false);

  // rota por hash (#/admin/<sec>) — portátil entre Next e Vite
  useEffect(() => {
    const read = () => { const h = window.location.hash.replace(/^#\/?(admin\/?)?/, ""); setSec(h); };
    read(); window.addEventListener("hashchange", read); return () => window.removeEventListener("hashchange", read);
  }, []);
  const go = (id: string) => { window.location.hash = `#/admin/${id}`; setSec(id); setOpenNav(false); };

  const cur = SECTIONS.find((s) => s.id === sec) || SECTIONS[0];
  return (
    <div style={S.wrap}>
      <aside style={{ ...S.aside, ...(openNav ? {} : {}) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, padding: "4px 6px 12px" }}>
          <span style={{ width: 26, height: 26, borderRadius: 7, background: accent, display: "grid", placeItems: "center", fontSize: 13 }}>{appName[0]}</span>
          {appName} <span style={{ fontSize: 10, background: "#1c2330", padding: "2px 6px", borderRadius: 6, color: "#93a1b8" }}>admin</span>
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => go(s.id)} style={{ textAlign: "left", border: 0, cursor: "pointer", borderRadius: 8, padding: "8px 11px", fontSize: 13.5, fontWeight: 500, background: sec === s.id ? accent : "transparent", color: sec === s.id ? "#fff" : "#93a1b8" }}>{s.label}</button>
          ))}
        </nav>
        <div style={{ borderTop: "1px solid #1c2330", paddingTop: 10, marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
          <a href={dashboardUrl} style={{ color: "#93a1b8", textDecoration: "none", fontSize: 13, padding: "6px 8px" }}>← Painel do usuário</a>
          <a href={homeUrl} style={{ color: "#93a1b8", textDecoration: "none", fontSize: 13, padding: "6px 8px" }}>← Voltar ao site</a>
        </div>
      </aside>
      <main style={S.main}>
        <h1 style={{ fontSize: 20, margin: "0 0 18px" }}>{cur.label}</h1>
        <Section sec={sec} appName={appName} accent={accent} db={db} />
      </main>
    </div>
  );
}

function Section({ sec, appName, accent, db }: { sec: string; appName: string; accent: string; db: SupabaseClient | null }) {
  switch (sec) {
    case "": return <Painel db={db} accent={accent} />;
    case "configuracoes": return <SiteConfig appName={appName} accent={accent} />;
    case "marca": return <Branding appName={appName} accent={accent} />;
    case "logs": return <Logs db={db} />;
    case "avisos": return <Notices appName={appName} accent={accent} />;
    case "newsletter": return <Newsletter db={db} />;
    case "visitantes": return <Visitors db={db} />;
    case "saude": return <Health accent={accent} db={db} />;
    case "ofertas": return <Offers appName={appName} accent={accent} />;
    case "recomendacoes": return <Nps db={db} appName={appName} accent={accent} />;
    case "ia": return <AiManage appName={appName} accent={accent} />;
    case "seo": return <Seo appName={appName} accent={accent} />;
    case "traducao": return <Translation appName={appName} accent={accent} />;
    case "clientes": return <Clients db={db} />;
    case "trustmrr": return <TrustMrr db={db} />;
    case "taxas": return <Fees accent={accent} />;
    case "banco": return <DbExport db={db} accent={accent} />;
    case "moderacao":
    case "mensagens": return <Messages appName={appName} accent={accent} />;
    case "chat": return <LiveChat appName={appName} accent={accent} />;
    default: return <p style={{ color: "#93a1b8" }}>Seção não encontrada.</p>;
  }
}

function Empty({ children }: { children: React.ReactNode }) { return <p style={{ color: "#93a1b8", fontSize: 13.5 }}>{children}</p>; }

function Painel({ db, accent }: { db: SupabaseClient | null; accent: string }) {
  const [m, setM] = useState<any>(null);
  useEffect(() => { (async () => {
    const profiles = await tryRows(db, "profiles", { limit: 5000 });
    const subs = await tryRows(db, "subscriptions", { limit: 5000 });
    const active = (subs || []).filter((s: any) => ["active", "trialing"].includes(s.status)).length;
    setM({ users: profiles?.length ?? null, subs: subs?.length ?? null, active });
  })(); }, [db]);
  if (!m) return <Empty>Carregando métricas...</Empty>;
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14 }}>
    <Stat label="Usuários" value={m.users != null ? String(m.users) : "—"} hint={m.users == null ? "tabela profiles ausente" : undefined} />
    <Stat label="Assinaturas" value={m.subs != null ? String(m.subs) : "—"} />
    <Stat label="Ativas / em teste" value={String(m.active)} />
    <Stat label="App" value="online" hint="painel administrativo" />
  </div>;
}

function SiteConfig({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const [f, setF] = useState<any>({}); useEffect(() => setF(cfg), [cfg]);
  return <Card><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
    <div><label style={S.label}>Nome do site</label><input style={S.input} value={f.site_name || ""} onChange={(e) => setF({ ...f, site_name: e.target.value })} placeholder={appName} /></div>
    <div><label style={S.label}>E-mail de suporte</label><input style={S.input} value={f.support_email || ""} onChange={(e) => setF({ ...f, support_email: e.target.value })} /></div>
    <div style={{ gridColumn: "1/3" }}><label style={S.label}>Slogan / descrição</label><textarea style={{ ...S.input, minHeight: 60 }} value={f.tagline || ""} onChange={(e) => setF({ ...f, tagline: e.target.value })} /></div>
    <div><label style={S.label}>WhatsApp</label><input style={S.input} value={f.whatsapp || ""} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} /></div>
    <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, alignSelf: "end" }}><input type="checkbox" checked={!!f.maintenance} onChange={(e) => setF({ ...f, maintenance: e.target.checked })} /> Modo manutenção</label>
    <div style={{ gridColumn: "1/3", display: "flex", gap: 10, alignItems: "center" }}><button style={btn(accent)} onClick={() => save(f)}>Salvar</button>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</div>
  </div></Card>;
}

function Branding({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const [f, setF] = useState<any>({}); useEffect(() => setF(cfg), [cfg]);
  return <Card><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
    <div><label style={S.label}>Nome da marca</label><input style={S.input} value={f.brand_name || ""} onChange={(e) => setF({ ...f, brand_name: e.target.value })} placeholder={appName} /></div>
    <div><label style={S.label}>URL do logo</label><input style={S.input} value={f.logo_url || ""} onChange={(e) => setF({ ...f, logo_url: e.target.value })} placeholder="/brand-logo.png" /></div>
    <div><label style={S.label}>URL do favicon</label><input style={S.input} value={f.favicon_url || ""} onChange={(e) => setF({ ...f, favicon_url: e.target.value })} /></div>
    <div><label style={S.label}>Cor primária</label><input type="color" style={{ ...S.input, height: 42, padding: 4 }} value={f.primary_color || accent} onChange={(e) => setF({ ...f, primary_color: e.target.value })} /></div>
    {f.logo_url && <img src={f.logo_url} alt="logo" style={{ height: 60, width: 60, objectFit: "contain", borderRadius: 10, border: "1px solid #24304a", gridColumn: "1/3" }} />}
    <div style={{ gridColumn: "1/3", display: "flex", gap: 10, alignItems: "center" }}><button style={btn(accent)} onClick={() => save(f)}>Salvar marca</button>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</div>
  </div></Card>;
}

function Notices({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const notices: any[] = cfg.notices || [];
  const [f, setF] = useState({ title: "", body: "", type: "info" });
  const add = () => { if (!f.title) return; save({ notices: [{ id: Date.now(), ...f }, ...notices] }); setF({ title: "", body: "", type: "info" }); };
  return <>
    <Card title="Publicar aviso no site"><div style={{ display: "grid", gridTemplateColumns: "2fr 1fr auto", gap: 10 }}>
      <input style={S.input} placeholder="Título" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
      <select style={S.input} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="info">Info</option><option value="warning">Aviso</option><option value="success">Sucesso</option></select>
      <button style={btn(accent)} onClick={add}>Publicar</button>
      <textarea style={{ ...S.input, gridColumn: "1/4", minHeight: 54 }} placeholder="Mensagem" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} />
    </div>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</Card>
    {notices.map((n) => <div key={n.id} style={{ ...S.card, marginBottom: 10, display: "flex", justifyContent: "space-between" }}><div><b>{n.title}</b> <span style={{ fontSize: 11, background: "#1c2330", padding: "1px 6px", borderRadius: 5 }}>{n.type}</span><div style={{ color: "#93a1b8", fontSize: 13 }}>{n.body}</div></div><button style={btn(accent, "ghost")} onClick={() => save({ notices: notices.filter((x) => x.id !== n.id) })}>Remover</button></div>)}
    {notices.length === 0 && <Empty>Nenhum aviso publicado.</Empty>}
  </>;
}

function Newsletter({ db }: { db: SupabaseClient | null }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { (async () => setRows(await tryRows(db, "newsletter_subscribers", { order: "created_at" })))(); }, [db]);
  if (rows === null) return <Card><Empty>Crie a tabela <code>newsletter_subscribers</code> (email, created_at) para listar os inscritos. O formulário de captura do site já pode gravar nela.</Empty></Card>;
  return <><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14, marginBottom: 16 }}><Stat label="Inscritos" value={String(rows.length)} /></div>
    <Card>{rows.map((r) => <div key={r.id || r.email} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, padding: "6px 0", borderBottom: "1px solid #1c2330" }}><span>{r.email}</span><span style={{ color: "#93a1b8" }}>{r.created_at ? new Date(r.created_at).toLocaleDateString("pt-BR") : ""}</span></div>)}{rows.length === 0 && <Empty>Sem inscritos ainda.</Empty>}</Card></>;
}

function Visitors({ db }: { db: SupabaseClient | null }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { (async () => { const r = (await tryRows(db, "visitor_events", { order: "created_at" })) || (await tryRows(db, "visits", { order: "created_at" })); setRows(r); })(); }, [db]);
  if (rows === null) return <Card><Empty>Sem tabela de visitantes (<code>visitor_events</code>) neste app. O rastreador de visitas pode gravar aqui.</Empty></Card>;
  const countBy = (k: string) => Object.entries(rows.reduce((a: any, r) => { const v = r[k] || "—"; a[v] = (a[v] || 0) + 1; return a; }, {})).sort((a: any, b: any) => b[1] - a[1]).slice(0, 8);
  return <><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14, marginBottom: 16 }}><Stat label="Visitas" value={String(rows.length)} /><Stat label="Páginas únicas" value={String(new Set(rows.map((r) => r.path)).size)} /></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14 }}>{[["path", "Páginas"], ["country", "Países"]].map(([k, l]) => <Card key={k} title={l as string}>{countBy(k as string).map(([n, c]: any) => <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n}</span><span style={{ color: "#93a1b8" }}>{c}</span></div>)}</Card>)}</div></>;
}

function Health({ accent, db }: { accent: string; db: SupabaseClient | null }) {
  const [st, setSt] = useState<Record<string, string>>({});
  useEffect(() => { (async () => { const o: Record<string, string> = {}; const t = Date.now(); try { if (db) { await db.from("profiles").select("id", { head: true, count: "exact" }); o["Supabase (DB)"] = `up (${Date.now() - t}ms)`; } else o["Supabase (DB)"] = "não configurado"; } catch { o["Supabase (DB)"] = "down"; } try { const t2 = Date.now(); await fetch(`${GW}/`); o["Gateway IA/Chat"] = `up (${Date.now() - t2}ms)`; } catch { o["Gateway IA/Chat"] = "down"; } setSt(o); })(); }, [db]);
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 14 }}>{Object.entries(st).map(([k, v]) => <div key={k} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}><b>{k}</b><span style={{ fontSize: 12, padding: "3px 9px", borderRadius: 999, background: v.startsWith("up") ? "#16351f" : "#1c2330", color: v.startsWith("up") ? "#4ade80" : "#93a1b8" }}>{v}</span></div>)}{Object.keys(st).length === 0 && <Empty>Verificando serviços...</Empty>}</div>;
}

function Offers({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const offers: any[] = cfg.offers || [];
  const [f, setF] = useState({ name: "", code: "", kind: "percent", value: "" });
  const add = () => { save({ offers: [{ id: Date.now(), ...f, code: f.code.toUpperCase(), active: true }, ...offers] }); setF({ name: "", code: "", kind: "percent", value: "" }); };
  return <>
    <Card title="Nova oferta / cupom"><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 10 }}>
      <input style={S.input} placeholder="Nome" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input style={S.input} placeholder="CÓDIGO" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} />
      <select style={S.input} value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="percent">%</option><option value="fixed">R$</option></select>
      <input style={S.input} placeholder="Valor" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} />
      <button style={btn(accent)} onClick={add}>Criar</button>
    </div>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</Card>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12 }}>{offers.map((o) => <div key={o.id} style={{ ...S.card, display: "flex", justifyContent: "space-between" }}><div><b>{o.code || o.name}</b><div style={{ color: "#93a1b8", fontSize: 13 }}>{o.kind === "percent" ? `${o.value}%` : brl(o.value)}</div></div><button style={btn(accent, o.active ? "solid" : "ghost")} onClick={() => save({ offers: offers.map((x) => x.id === o.id ? { ...x, active: !x.active } : x) })}>{o.active ? "Ativo" : "Inativo"}</button></div>)}{offers.length === 0 && <Empty>Nenhuma oferta.</Empty>}</div>
  </>;
}

function Nps({ db, appName, accent }: { db: SupabaseClient | null; appName: string; accent: string }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { (async () => setRows(await tryRows(db, "nps_responses", { order: "created_at" })))(); }, [db]);
  const scores = (rows || []).map((r) => Number(r.score)).filter((n) => !isNaN(n));
  const prom = scores.filter((s) => s >= 9).length, det = scores.filter((s) => s <= 6).length;
  const nps = scores.length ? Math.round(((prom - det) / scores.length) * 100) : 0;
  return <><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 14, marginBottom: 16 }}>
    <Stat label="NPS" value={String(nps)} hint="promotores − detratores" /><Stat label="Respostas" value={String(scores.length)} /><Stat label="Promotores" value={String(prom)} /><Stat label="Detratores" value={String(det)} /></div>
    {rows === null ? <Card><Empty>Crie <code>nps_responses</code> (score int, comment text, created_at) para coletar recomendações no dashboard do usuário.</Empty></Card>
      : <Card>{rows.slice(0, 50).map((r) => <div key={r.id} style={{ fontSize: 13.5, padding: "5px 0", borderBottom: "1px solid #1c2330" }}><b style={{ color: r.score >= 9 ? "#4ade80" : r.score <= 6 ? "#f87171" : "#eab308" }}>{r.score}</b> · {r.comment}</div>)}{rows.length === 0 && <Empty>Sem respostas.</Empty>}</Card>}
  </>;
}

function AiManage({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const [f, setF] = useState<any>({}); useEffect(() => setF(cfg.ai || {}), [cfg]);
  return <Card><p style={{ color: "#93a1b8", fontSize: 13.5, marginTop: 0 }}>O assistente de IA do chat (canto inferior direito) responde em Markdown com base nas informações públicas do {appName}, sem expor dados sigilosos. Backend: <code>saas-chat.ucpvkj.easypanel.host</code> (NVIDIA NIM).</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5 }}><input type="checkbox" checked={f.enabled !== false} onChange={(e) => setF({ ...f, enabled: e.target.checked })} /> Chat de IA ativo</label>
      <div><label style={S.label}>Saudação</label><input style={S.input} value={f.greeting || ""} onChange={(e) => setF({ ...f, greeting: e.target.value })} placeholder="Dúvidas? Fale com a gente." /></div>
      <div style={{ gridColumn: "1/3" }}><label style={S.label}>Instruções extras p/ a IA (contexto do {appName})</label><textarea style={{ ...S.input, minHeight: 80 }} value={f.system_extra || ""} onChange={(e) => setF({ ...f, system_extra: e.target.value })} placeholder={`Ex.: ${appName} é um SaaS de... Planos: ...`} /></div>
    </div>
    <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center" }}><button style={btn(accent)} onClick={() => save({ ai: f })}>Salvar IA</button>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</div>
  </Card>;
}

function Seo({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const [f, setF] = useState<any>({}); useEffect(() => setF(cfg.seo || {}), [cfg]);
  const F = (k: string, l: string) => <div><label style={S.label}>{l}</label><input style={S.input} value={f[k] || ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>;
  return <Card><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
    {F("meta_title", "Meta título")}{F("canonical", "URL canônica")}
    <div style={{ gridColumn: "1/3" }}><label style={S.label}>Meta descrição</label><textarea style={{ ...S.input, minHeight: 54 }} value={f.meta_description || ""} onChange={(e) => setF({ ...f, meta_description: e.target.value })} /></div>
    {F("og_image", "Open Graph (imagem)")}{F("robots", "Robots")}{F("ga_id", "Google Analytics")}{F("gsc_token", "Search Console")}
    <div style={{ gridColumn: "1/3", display: "flex", gap: 10, alignItems: "center" }}><button style={btn(accent)} onClick={() => save({ seo: f })}>Salvar SEO</button>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</div>
  </div></Card>;
}

function Translation({ appName, accent }: { appName: string; accent: string }) {
  const { cfg, save, msg } = useConfig(appName); const [f, setF] = useState<any>({}); useEffect(() => setF(cfg.i18n || {}), [cfg]);
  const langs = [["pt-BR", "Português"], ["en", "English"], ["es", "Español"], ["fr", "Français"]];
  const toggle = (c: string) => { const set = new Set(f.enabled || ["pt-BR"]); set.has(c) ? set.delete(c) : set.add(c); setF({ ...f, enabled: [...set] }); };
  return <Card><p style={{ color: "#93a1b8", fontSize: 13.5, marginTop: 0 }}>Idiomas disponíveis no seletor do site.</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>{langs.map(([c, l]) => <label key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, border: "1px solid #24304a", borderRadius: 8, padding: "8px 11px" }}><input type="checkbox" checked={(f.enabled || ["pt-BR"]).includes(c)} onChange={() => toggle(c)} /> {l} <span style={{ color: "#6b7789", fontSize: 12 }}>({c})</span></label>)}</div>
    <div style={{ marginTop: 12 }}><label style={S.label}>Idioma padrão</label><select style={S.input} value={f.default || "pt-BR"} onChange={(e) => setF({ ...f, default: e.target.value })}>{langs.map(([c, l]) => <option key={c} value={c}>{l}</option>)}</select></div>
    <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center" }}><button style={btn(accent)} onClick={() => save({ i18n: f })}>Salvar idiomas</button>{msg && <span style={{ fontSize: 13, color: "#93a1b8" }}>{msg}</span>}</div>
  </Card>;
}

function Clients({ db }: { db: SupabaseClient | null }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { (async () => setRows(await tryRows(db, "subscriptions", { order: "updated_at" })))(); }, [db]);
  if (rows === null) return <Card><Empty>Sem tabela <code>subscriptions</code> neste app.</Empty></Card>;
  return <Card><table style={{ width: "100%", fontSize: 13.5, borderCollapse: "collapse" }}><thead><tr style={{ color: "#93a1b8", textAlign: "left" }}><th style={{ padding: "6px 0" }}>Usuário</th><th>Plano</th><th>Status</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id} style={{ borderTop: "1px solid #1c2330" }}><td style={{ padding: "6px 0" }}>{r.user_id?.slice?.(0, 8) || "—"}</td><td>{r.plan_slug || r.plan || "—"}</td><td>{r.status}</td></tr>)}</tbody></table>{rows.length === 0 && <Empty>Nenhum cliente ainda.</Empty>}</Card>;
}

function TrustMrr({ db }: { db: SupabaseClient | null }) {
  const [m, setM] = useState<any>(null);
  useEffect(() => { (async () => { const subs = await tryRows(db, "subscriptions", { limit: 5000 }); const plans = await tryRows(db, "plans", { limit: 200 }); const price: any = {}; (plans || []).forEach((p: any) => price[p.slug] = Number(p.monthly_price) || 0); let mrr = 0, active = 0; (subs || []).forEach((s: any) => { if (["active", "trialing"].includes(s.status)) { active++; mrr += price[s.plan_slug] || 0; } }); setM({ mrr, active, has: subs !== null }); })(); }, [db]);
  if (!m) return <Empty>Calculando...</Empty>;
  return <><Card><div style={{ display: "flex", gap: 12, alignItems: "center" }}><span style={{ fontSize: 26 }}>✅</span><div><b>MRR verificado</b><div style={{ color: "#93a1b8", fontSize: 13 }}>Calculado das assinaturas ativas × preço do plano (Stripe → Supabase). Números auditáveis.</div></div></div></Card>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14 }}><Stat label="MRR verificado" value={brl(m.mrr)} /><Stat label="ARR" value={brl(m.mrr * 12)} /><Stat label="Assinaturas ativas" value={String(m.active)} />{!m.has && <Stat label="Fonte" value="—" hint="tabela subscriptions ausente" />}</div></>;
}

function Fees({ accent }: { accent: string }) {
  const [amt, setAmt] = useState("100"); const v = Number(amt) || 0; const stripe = v * 0.0399 + 0.39;
  return <Card title="Simulador de taxa Stripe (Brasil)"><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14, alignItems: "end" }}>
    <div><label style={S.label}>Valor da venda (R$)</label><input style={S.input} value={amt} onChange={(e) => setAmt(e.target.value)} /></div>
    <Stat label="Taxa estimada" value={brl(stripe)} hint="~3,99% + R$0,39" /><Stat label="Você recebe" value={brl(v - stripe)} /><Stat label="% custo" value={`${v ? ((stripe / v) * 100).toFixed(1) : 0}%`} />
  </div></Card>;
}

function DbExport({ db, accent }: { db: SupabaseClient | null; accent: string }) {
  const [busy, setBusy] = useState(false);
  const run = async () => { if (!db) return; setBusy(true); const tables = ["profiles", "subscriptions", "plans", "payments", "newsletter_subscribers", "nps_responses"]; const dump: any = { exported_at: new Date().toISOString() }; for (const t of tables) dump[t] = (await tryRows(db, t)) || []; const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `backup-${Date.now()}.json`; a.click(); setBusy(false); };
  return <Card title="Banco de dados"><p style={{ color: "#93a1b8", fontSize: 13.5, marginTop: 0 }}>Exporta um backup JSON das tabelas disponíveis (best-effort — inclui só as que existem).</p><button style={btn(accent)} disabled={busy || !db} onClick={run}>{busy ? "Exportando..." : "Exportar backup"}</button>{!db && <Empty>Supabase não configurado neste app.</Empty>}</Card>;
}

function Messages({ appName, accent }: { appName: string; accent: string }) {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const r = await fetch(`${GW}/support?app=${encodeURIComponent(appName)}`); const d = await r.json(); setRows((d.messages || []).reverse()); } catch { /* */ } setLoading(false); })(); }, [appName]);
  if (loading) return <Empty>Carregando mensagens...</Empty>;
  return <>{rows.map((r, i) => <div key={i} style={{ ...S.card, marginBottom: 10 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><b>{r.email || "Visitante"}</b><span style={{ color: "#6b7789" }}>{r.at ? new Date(r.at * 1000).toLocaleString("pt-BR") : ""}</span></div><p style={{ margin: "6px 0 0", fontSize: 14 }}>{r.text}</p></div>)}{rows.length === 0 && <Empty>Nenhuma mensagem recebida pelo chat ainda.</Empty>}</>;
}

function LiveChat({ appName, accent }: { appName: string; accent: string }) {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true);
  const load = async () => { try { const r = await fetch(`${GW}/support?app=${encodeURIComponent(appName)}`); const d = await r.json(); setRows((d.messages || []).reverse()); } catch { /* */ } setLoading(false); };
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t); }, [appName]);
  if (loading) return <Empty>Conectando ao chat...</Empty>;
  return <><Card><div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5 }}><span style={{ width: 8, height: 8, borderRadius: 999, background: "#4ade80" }} /> Chat ao vivo — atualiza a cada 15s · {rows.length} mensagens</div></Card>
    {rows.map((r, i) => <div key={i} style={{ ...S.card, marginBottom: 10 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><b>{r.email || "Visitante"}</b><span style={{ color: "#6b7789" }}>{r.at ? new Date(r.at * 1000).toLocaleString("pt-BR") : ""}</span></div><p style={{ margin: "6px 0 8px", fontSize: 14 }}>{r.text}</p><p style={{ fontSize: 12, color: "#6b7789", margin: 0 }}>Responda ao usuário pelo e-mail informado ou pelo chat integrado do app.</p></div>)}
    {rows.length === 0 && <Empty>Nenhuma conversa ainda. As mensagens do botão "Falar com a equipe" aparecem aqui.</Empty>}</>;
}

function Logs({ db }: { db: SupabaseClient | null }) {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { (async () => setRows((await tryRows(db, "audit_logs", { order: "created_at" })) || (await tryRows(db, "logs", { order: "created_at" }))))(); }, [db]);
  if (rows === null) return <Card><Empty>Sem tabela de logs (<code>audit_logs</code>) neste app.</Empty></Card>;
  return <Card>{rows.slice(0, 100).map((r, i) => <div key={i} style={{ fontSize: 13, padding: "5px 0", borderBottom: "1px solid #1c2330", display: "flex", justifyContent: "space-between" }}><span>{r.action || r.event || r.type} {r.actor_email || r.email || ""}</span><span style={{ color: "#6b7789" }}>{r.created_at ? new Date(r.created_at).toLocaleString("pt-BR") : ""}</span></div>)}{rows.length === 0 && <Empty>Sem eventos registrados.</Empty>}</Card>;
}
