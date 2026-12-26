import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/AdminLayout';
import { supabase } from '@/integrations/supabase/client';
import { adminPost, brl } from '@/lib/adminApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Trash2, Download, Zap } from 'lucide-react';
import { toast } from 'sonner';

const db = supabase as any;

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card><CardContent className="pt-5">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
    </CardContent></Card>
  );
}

// ---------------- Visão geral ----------------
function Overview() {
  const [m, setM] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const [users, products, subs, tickets, visitors, plans] = await Promise.all([
        db.from('profiles').select('id', { count: 'exact', head: true }),
        db.from('saas_products').select('id', { count: 'exact', head: true }),
        db.from('subscriptions').select('plan_slug,status'),
        db.from('support_messages').select('id', { count: 'exact', head: true }).eq('status', 'open'),
        db.from('visitor_events').select('id', { count: 'exact', head: true }),
        db.from('plans').select('slug,monthly_price,yearly_price'),
      ]);
      const priceBySlug: Record<string, number> = {};
      (plans.data || []).forEach((p: any) => { priceBySlug[p.slug] = Number(p.monthly_price) || 0; });
      let mrr = 0; const byPlan: Record<string, number> = {};
      (subs.data || []).forEach((s: any) => {
        byPlan[s.plan_slug] = (byPlan[s.plan_slug] || 0) + 1;
        if (['active', 'trialing'].includes(s.status)) mrr += priceBySlug[s.plan_slug] || 0;
      });
      setM({ users: users.count || 0, products: products.count || 0, paying: (subs.data || []).filter((s: any) => priceBySlug[s.plan_slug]).length, tickets: tickets.count || 0, visitors: visitors.count || 0, mrr, byPlan });
    })();
  }, []);
  if (!m) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="MRR" value={brl(m.mrr)} hint="receita recorrente mensal estimada" />
        <Stat label="ARR" value={brl(m.mrr * 12)} hint="receita anualizada" />
        <Stat label="Usuários" value={String(m.users)} />
        <Stat label="Assinantes pagos" value={String(m.paying)} />
        <Stat label="Produtos SaaS" value={String(m.products)} />
        <Stat label="Chamados abertos" value={String(m.tickets)} />
        <Stat label="Visitas registradas" value={String(m.visitors)} />
        <Stat label="Conversão" value={m.users ? `${Math.round((m.paying / m.users) * 100)}%` : '0%'} hint="pagos / usuários" />
      </div>
      <Card>
        <CardHeader><CardTitle className="text-base">Assinaturas por plano</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {Object.entries(m.byPlan).map(([slug, n]: any) => (
            <div key={slug} className="flex items-center gap-3">
              <span className="capitalize w-28 text-sm">{slug}</span>
              <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${Math.min(100, (n / Math.max(1, m.users)) * 100)}%` }} />
              </div>
              <span className="text-sm font-medium w-8 text-right">{n as number}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------- Produtos SaaS ----------------
function Products() {
  const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ name: '', domain: '', category: '', monthly_price: '', customers: '' });
  const load = async () => setRows((await db.from('saas_products').select('*').order('created_at', { ascending: false })).data || []);
  useEffect(() => { load(); }, []);
  const add = async () => {
    if (!f.name) return;
    await db.from('saas_products').insert({ name: f.name, domain: f.domain, category: f.category, monthly_price: Number(f.monthly_price) || 0, customers: Number(f.customers) || 0, mrr: (Number(f.monthly_price) || 0) * (Number(f.customers) || 0) });
    setF({ name: '', domain: '', category: '', monthly_price: '', customers: '' }); toast.success('Produto adicionado'); load();
  };
  const del = async (id: string) => { await db.from('saas_products').delete().eq('id', id); load(); };
  return (
    <div className="space-y-5">
      <Card><CardHeader><CardTitle className="text-base">Cadastrar produto SaaS</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <Input placeholder="Nome" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <Input placeholder="Domínio" value={f.domain} onChange={(e) => setF({ ...f, domain: e.target.value })} />
          <Input placeholder="Categoria" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} />
          <Input placeholder="R$/mês" value={f.monthly_price} onChange={(e) => setF({ ...f, monthly_price: e.target.value })} />
          <Input placeholder="Clientes" value={f.customers} onChange={(e) => setF({ ...f, customers: e.target.value })} />
          <Button onClick={add} className="col-span-2 md:col-span-5"><Plus className="w-4 h-4 mr-2" /> Adicionar</Button>
        </CardContent>
      </Card>
      <div className="grid md:grid-cols-2 gap-3">
        {rows.map((r) => (
          <Card key={r.id}><CardContent className="pt-5 flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold flex items-center gap-2">{r.name} <Badge variant="secondary">{r.status}</Badge></div>
              <div className="text-xs text-muted-foreground">{r.domain} · {r.category}</div>
              <div className="text-sm mt-2">MRR {brl(r.mrr)} · {r.customers} clientes</div>
            </div>
            <Button size="icon" variant="ghost" onClick={() => del(r.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
          </CardContent></Card>
        ))}
        {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhum produto cadastrado. O SecureVault é o produto atual.</p>}
      </div>
    </div>
  );
}

// ---------------- Financeiro ----------------
function Finance() {
  const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ kind: 'revenue', description: '', amount: '', category: '' });
  const load = async () => setRows((await db.from('saas_finance').select('*').order('occurred_at', { ascending: false })).data || []);
  useEffect(() => { load(); }, []);
  const totals = rows.reduce((a, r) => { a[r.kind] = (a[r.kind] || 0) + Number(r.amount); return a; }, {} as any);
  const profit = (totals.revenue || 0) - (totals.expense || 0) - (totals.investment || 0);
  const add = async () => { if (!f.amount) return; await db.from('saas_finance').insert({ kind: f.kind, description: f.description, amount: Number(f.amount), category: f.category }); setF({ kind: 'revenue', description: '', amount: '', category: '' }); load(); };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <Stat label="Receitas" value={brl(totals.revenue || 0)} />
        <Stat label="Despesas" value={brl((totals.expense || 0) + (totals.investment || 0))} />
        <Stat label="Lucro líquido" value={brl(profit)} />
      </div>
      <Card><CardHeader><CardTitle className="text-base">Lançar movimento</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <select className="border rounded-md px-2 bg-background" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}>
            <option value="revenue">Receita</option><option value="expense">Despesa</option><option value="investment">Investimento</option>
          </select>
          <Input placeholder="Categoria (servidor, API...)" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} />
          <Input placeholder="Descrição" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
          <Input placeholder="Valor" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} />
          <Button onClick={add}><Plus className="w-4 h-4 mr-2" /> Lançar</Button>
        </CardContent>
      </Card>
      <Card><CardContent className="pt-5 space-y-1">
        {rows.map((r) => (
          <div key={r.id} className="flex justify-between text-sm py-1 border-b border-border/50">
            <span>{r.occurred_at} · <Badge variant="secondary">{r.kind}</Badge> {r.description}</span>
            <span className={r.kind === 'revenue' ? 'text-green-600' : 'text-destructive'}>{brl(r.amount)}</span>
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhum lançamento.</p>}
      </CardContent></Card>
    </div>
  );
}

// ---------------- Assinaturas ----------------
function Subscriptions() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => {
    const { data } = await db.from('subscriptions').select('*, profiles(email,full_name)').order('updated_at', { ascending: false });
    setRows(data || []);
  })(); }, []);
  return (
    <Card><CardContent className="pt-5 overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-left text-muted-foreground border-b border-border"><th className="py-2">Usuário</th><th>Plano</th><th>Status</th><th>Ciclo</th><th>Renova</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.id} className="border-b border-border/40">
            <td className="py-2">{r.profiles?.email || r.user_id?.slice(0, 8)}</td>
            <td className="capitalize">{r.plan_slug}</td>
            <td><Badge variant={['active', 'trialing'].includes(r.status) ? 'default' : 'secondary'}>{r.status}</Badge></td>
            <td>{r.billing_cycle}</td>
            <td>{r.current_period_end ? new Date(r.current_period_end).toLocaleDateString('pt-BR') : '—'}</td>
          </tr>
        ))}</tbody>
      </table>
      {rows.length === 0 && <p className="text-sm text-muted-foreground py-3">Nenhuma assinatura.</p>}
    </CardContent></Card>
  );
}

// ---------------- Ofertas ----------------
function Offers() {
  const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ code: '', kind: 'percent', value: '' });
  const load = async () => setRows((await db.from('saas_offers').select('*').order('created_at', { ascending: false })).data || []);
  useEffect(() => { load(); }, []);
  const add = async () => { if (!f.code) return; await db.from('saas_offers').insert({ code: f.code.toUpperCase(), kind: f.kind, value: Number(f.value) || 0 }); setF({ code: '', kind: 'percent', value: '' }); load(); };
  const toggle = async (r: any) => { await db.from('saas_offers').update({ active: !r.active }).eq('id', r.id); load(); };
  return (
    <div className="space-y-5">
      <Card><CardHeader><CardTitle className="text-base">Nova oferta / cupom</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Input placeholder="CÓDIGO" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} />
          <select className="border rounded-md px-2 bg-background" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="percent">% percentual</option><option value="fixed">R$ fixo</option></select>
          <Input placeholder="Valor" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} />
          <Button onClick={add}><Plus className="w-4 h-4 mr-2" /> Criar</Button>
        </CardContent>
      </Card>
      <div className="grid md:grid-cols-3 gap-3">
        {rows.map((r) => (
          <Card key={r.id}><CardContent className="pt-5 flex items-center justify-between">
            <div><div className="font-mono font-semibold">{r.code}</div><div className="text-sm text-muted-foreground">{r.kind === 'percent' ? `${r.value}%` : brl(r.value)}</div></div>
            <Button size="sm" variant={r.active ? 'default' : 'outline'} onClick={() => toggle(r)}>{r.active ? 'Ativo' : 'Inativo'}</Button>
          </CardContent></Card>
        ))}
        {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma oferta.</p>}
      </div>
    </div>
  );
}

// ---------------- Usuários ----------------
function UsersModule() {
  const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ email: '', password: '', full_name: '', make_admin: false });
  const [busy, setBusy] = useState(false);
  const load = async () => setRows((await db.from('profiles').select('id,email,full_name,role,plan_slug,created_at').order('created_at', { ascending: false })).data || []);
  useEffect(() => { load(); }, []);
  const create = async () => {
    if (!f.email || !f.password) { toast.error('Informe e-mail e senha'); return; }
    setBusy(true);
    try { await adminPost('create_user', { ...f, plan: 'enterprise' }); toast.success('Usuário criado no plano máximo'); setF({ email: '', password: '', full_name: '', make_admin: false }); load(); }
    catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  };
  const setPlan = async (id: string, plan: string) => { try { await adminPost('set_plan', { user_id: id, plan }); toast.success('Plano atualizado'); load(); } catch (e: any) { toast.error(e.message); } };
  return (
    <div className="space-y-5">
      <Card><CardHeader><CardTitle className="text-base">Criar conta (acesso máximo)</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <Input placeholder="Nome" value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} />
          <Input placeholder="E-mail" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <Input placeholder="Senha" type="text" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
          <Button onClick={create} disabled={busy}>{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Criar usuário'}</Button>
          <label className="flex items-center gap-2 text-sm col-span-full"><input type="checkbox" checked={f.make_admin} onChange={(e) => setF({ ...f, make_admin: e.target.checked })} /> Conceder privilégios de administrador</label>
        </CardContent>
      </Card>
      <Card><CardContent className="pt-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-muted-foreground border-b border-border"><th className="py-2">Usuário</th><th>Papel</th><th>Plano</th><th>Ações</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} className="border-b border-border/40">
              <td className="py-2">{r.full_name || '—'}<div className="text-xs text-muted-foreground">{r.email}</div></td>
              <td>{r.role === 'admin' ? <Badge className="bg-primary">admin</Badge> : <Badge variant="secondary">usuário</Badge>}</td>
              <td className="capitalize">{r.plan_slug}</td>
              <td><select className="border rounded px-1 bg-background text-xs" value={r.plan_slug || 'inicial'} onChange={(e) => setPlan(r.id, e.target.value)}>
                <option value="inicial">inicial</option><option value="starter">starter</option><option value="pro">pro</option><option value="enterprise">enterprise</option>
              </select></td>
            </tr>
          ))}</tbody>
        </table>
      </CardContent></Card>
    </div>
  );
}

// ---------------- Suporte (admin) ----------------
function SupportAdmin() {
  const [rows, setRows] = useState<any[]>([]);
  const [reply, setReply] = useState<Record<string, string>>({});
  const load = async () => setRows((await db.from('support_messages').select('*, profiles(email)').order('priority', { ascending: false }).order('created_at', { ascending: false })).data || []);
  useEffect(() => { load(); }, []);
  const send = async (id: string, resolve = false) => { try { await adminPost('reply_support', { id, reply: reply[id], resolve }); toast.success('Resposta enviada'); load(); } catch (e: any) { toast.error(e.message); } };
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <Card key={r.id} className={r.priority ? 'border-primary/40' : ''}>
          <CardContent className="pt-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{r.subject}</span>
              <div className="flex gap-2">{r.priority && <Badge className="bg-primary"><Zap className="w-3 h-3" /> Prioritário</Badge>}<Badge variant={r.status === 'resolved' ? 'default' : 'secondary'}>{r.status}</Badge></div>
            </div>
            <div className="text-xs text-muted-foreground">{r.profiles?.email || r.email} · {new Date(r.created_at).toLocaleString('pt-BR')}</div>
            <p className="text-sm whitespace-pre-wrap">{r.message}</p>
            {r.admin_reply && <div className="p-2 rounded bg-primary/5 border border-primary/20 text-sm">{r.admin_reply}</div>}
            <Textarea placeholder="Responder..." rows={2} value={reply[r.id] || ''} onChange={(e) => setReply({ ...reply, [r.id]: e.target.value })} />
            <div className="flex gap-2"><Button size="sm" onClick={() => send(r.id, false)}>Responder</Button><Button size="sm" variant="outline" onClick={() => send(r.id, true)}>Responder e resolver</Button></div>
          </CardContent>
        </Card>
      ))}
      {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma mensagem de suporte.</p>}
    </div>
  );
}

// ---------------- Visitantes ----------------
function Visitors() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => setRows((await db.from('visitor_events').select('*').order('created_at', { ascending: false }).limit(500)).data || []))(); }, []);
  const agg = (key: string) => Object.entries(rows.reduce((a, r) => { const k = r[key] || '—'; a[k] = (a[k] || 0) + 1; return a; }, {} as any)).sort((a: any, b: any) => b[1] - a[1]).slice(0, 8);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Visitas (amostra)" value={String(rows.length)} />
        <Stat label="Países" value={String(new Set(rows.map((r) => r.country).filter(Boolean)).size)} />
        <Stat label="Mobile" value={`${rows.length ? Math.round((rows.filter((r) => r.device === 'mobile').length / rows.length) * 100) : 0}%`} />
        <Stat label="Páginas únicas" value={String(new Set(rows.map((r) => r.path)).size)} />
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {[['path', 'Páginas'], ['country', 'Países'], ['browser', 'Navegadores']].map(([k, label]) => (
          <Card key={k}><CardHeader><CardTitle className="text-sm">{label}</CardTitle></CardHeader>
            <CardContent className="space-y-1">{agg(k).map(([name, n]: any) => (<div key={name} className="flex justify-between text-sm"><span className="truncate">{name}</span><span className="text-muted-foreground">{n}</span></div>))}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ---------------- Monitoramento ----------------
function Monitoring() {
  const services = [
    { service: 'Supabase (DB)', url: 'https://daujnhxudhhebqywfgtb.supabase.co/rest/v1/' },
    { service: 'API serverless', url: '/api/track?p=health' },
  ];
  const [status, setStatus] = useState<Record<string, string>>({});
  useEffect(() => { (async () => {
    const out: Record<string, string> = {};
    for (const s of services) { try { const t = Date.now(); await fetch(s.url, { method: 'GET', mode: 'no-cors' }); out[s.service] = `up (${Date.now() - t}ms)`; } catch { out[s.service] = 'down'; } }
    setStatus(out);
  })(); /* eslint-disable-next-line */ }, []);
  return (
    <div className="grid md:grid-cols-2 gap-3">
      {services.map((s) => (
        <Card key={s.service}><CardContent className="pt-5 flex items-center justify-between">
          <div><div className="font-semibold">{s.service}</div><div className="text-xs text-muted-foreground">{s.url}</div></div>
          <Badge variant={(status[s.service] || '').startsWith('up') ? 'default' : 'secondary'}>{status[s.service] || 'verificando...'}</Badge>
        </CardContent></Card>
      ))}
      <Card><CardContent className="pt-5 text-sm text-muted-foreground">Stripe e Webhook ativos (configurados via skill). Monitoramento contínuo pode ser conectado a um cron.</CardContent></Card>
    </div>
  );
}

// ---------------- SEO ----------------
function Seo() {
  const [f, setF] = useState<any>({ meta_title: '', meta_description: '', og_image: '', robots: 'index, follow', ga_id: '', gtm_id: '', gsc_token: '' });
  const [id, setId] = useState<string | null>(null);
  useEffect(() => { (async () => { const { data } = await db.from('seo_settings').select('*').is('product_id', null).maybeSingle(); if (data) { setF(data); setId(data.id); } })(); }, []);
  const save = async () => {
    const payload = { ...f, product_id: null, updated_at: new Date().toISOString() };
    if (id) await db.from('seo_settings').update(payload).eq('id', id);
    else { const { data } = await db.from('seo_settings').insert(payload).select().maybeSingle(); if (data) setId(data.id); }
    toast.success('SEO salvo');
  };
  const Field = (k: string, label: string) => (<div><label className="text-sm text-muted-foreground">{label}</label><Input value={f[k] || ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>);
  return (
    <Card><CardContent className="pt-5 grid md:grid-cols-2 gap-3">
      {Field('meta_title', 'Meta título')}{Field('robots', 'Robots')}
      <div className="md:col-span-2"><label className="text-sm text-muted-foreground">Meta descrição</label><Textarea value={f.meta_description || ''} onChange={(e) => setF({ ...f, meta_description: e.target.value })} rows={2} /></div>
      {Field('og_image', 'Open Graph (imagem)')}{Field('gsc_token', 'Search Console token')}
      {Field('ga_id', 'Google Analytics ID')}{Field('gtm_id', 'Google Tag Manager ID')}
      <Button className="md:col-span-2" onClick={save}>Salvar SEO</Button>
    </CardContent></Card>
  );
}

// ---------------- Backup ----------------
function Backup() {
  const [busy, setBusy] = useState(false);
  const exportAll = async () => {
    setBusy(true);
    const tables = ['saas_products', 'saas_finance', 'saas_offers', 'seo_settings', 'plans', 'subscriptions', 'support_messages', 'audit_logs'];
    const dump: any = { exported_at: new Date().toISOString() };
    for (const t of tables) dump[t] = (await db.from(t).select('*')).data || [];
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `securevault-backup-${Date.now()}.json`; a.click();
    setBusy(false); toast.success('Backup exportado');
  };
  return (
    <Card><CardContent className="pt-5 space-y-3">
      <p className="text-sm text-muted-foreground">Exporte configurações, produtos, métricas e integrações em um arquivo JSON.</p>
      <Button onClick={exportAll} disabled={busy}>{busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />} Exportar backup</Button>
    </CardContent></Card>
  );
}

// ---------------- API administrativa ----------------
function ApiModule() {
  return (
    <Card><CardContent className="pt-5 space-y-3 text-sm">
      <p className="text-muted-foreground">A API administrativa permite que outros sistemas consultem métricas e produtos. As ações abaixo já existem como funções serverless protegidas (somente admin):</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><code>POST /api/admin</code> — create_user, set_plan, reply_support</li>
        <li><code>POST /api/checkout</code>, <code>/api/portal</code>, <code>/api/subscription</code> — billing</li>
        <li><code>POST /api/webhook</code> — sincronização Stripe → Supabase</li>
      </ul>
      <p className="text-muted-foreground">Autenticação via <code>Authorization: Bearer &lt;token Supabase&gt;</code>. O Supabase também expõe a REST/GraphQL API protegida por RLS para integrações de leitura.</p>
    </CardContent></Card>
  );
}

// ---------------- Logs ----------------
function Logs() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => setRows((await db.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200)).data || []))(); }, []);
  return (
    <Card><CardContent className="pt-5 space-y-1">
      {rows.map((r) => (<div key={r.id} className="text-sm py-1 border-b border-border/40 flex justify-between gap-3"><span><Badge variant="secondary" className="mr-2">{r.action}</Badge>{r.actor_email} → {r.target}</span><span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString('pt-BR')}</span></div>))}
      {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhum evento registrado ainda.</p>}
    </CardContent></Card>
  );
}

// ---------------- Clientes (assinantes pagantes) ----------------
function Clientes() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => { const { data } = await db.from('subscriptions').select('*, profiles(nome_completo,email)').neq('plan_slug', 'inicial').order('updated_at', { ascending: false }); setRows(data || []); })(); }, []);
  return (<Card><CardContent className="pt-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground border-b"><th className="py-2">Cliente</th><th>Plano</th><th>Status</th><th>Renova</th></tr></thead>
    <tbody>{rows.map((r) => (<tr key={r.id} className="border-b"><td className="py-2">{r.profiles?.nome_completo || r.profiles?.email || r.user_id?.slice(0, 8)}</td><td className="capitalize">{r.plan_slug}</td><td><Badge variant={['active', 'trialing'].includes(r.status) ? 'default' : 'secondary'}>{r.status}</Badge></td><td>{r.current_period_end ? new Date(r.current_period_end).toLocaleDateString('pt-BR') : '—'}</td></tr>))}</tbody></table>
    {rows.length === 0 && <p className="text-sm text-muted-foreground py-3">Nenhum cliente pagante ainda.</p>}</CardContent></Card>);
}
// ---------------- Planos ----------------
function PlanosMod() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => setRows((await db.from('plans').select('*').order('sort_order')).data || []))(); }, []);
  return (<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">{rows.map((p) => (<Card key={p.slug}><CardContent className="pt-5"><div className="font-semibold">{p.name} {p.highlight && <Badge className="ml-1">popular</Badge>}</div><div className="text-2xl font-bold mt-1">{p.billing_type === 'free' ? 'Grátis' : brl(p.monthly_price)}</div><div className="text-xs text-muted-foreground">anual {brl(p.yearly_price)}</div><div className="text-xs mt-2 text-muted-foreground">{(p.features || []).length} recursos · sincronizado com Stripe</div></CardContent></Card>))}</div>);
}
// ---------------- Globo Interativo (acessos por país) ----------------
function Globo() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { (async () => setRows((await db.from('visitor_events').select('country').limit(2000)).data || []))(); }, []);
  const byCountry = Object.entries(rows.reduce((a: any, r) => { if (r.country) a[r.country] = (a[r.country] || 0) + 1; return a; }, {})).sort((a: any, b: any) => b[1] - a[1]);
  return (<Card><CardHeader><CardTitle className="text-base">Acessos por país</CardTitle></CardHeader><CardContent>
    {byCountry.length === 0 ? <p className="text-sm text-muted-foreground">Ainda sem dados de geolocalização.</p> : <div className="space-y-1">{byCountry.map(([c, n]: any) => (<div key={c} className="flex items-center gap-3"><span className="w-16 text-sm">{c}</span><div className="flex-1 h-3 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary" style={{ width: `${Math.min(100, n / rows.length * 100)}%` }} /></div><span className="text-sm w-8 text-right">{n}</span></div>))}</div>}
  </CardContent></Card>);
}
// ---------------- Configurações ----------------
function ConfigMod() {
  const [fb, setFb] = useState<any[]>([]);
  useEffect(() => { (async () => setRows())(); async function setRows() { const { data } = await db.from('cancellation_feedback').select('*').order('created_at', { ascending: false }).limit(50); setFb(data || []); } }, []);
  return (<div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">Conta administrativa</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground space-y-1"><p>Admin: <strong className="text-foreground">contato@estevamsouza.com.br</strong></p><p>Supabase jbjwqnzaagzoetzssgeh · Stripe webhook ativo · CORS e rate-limit configurados.</p></CardContent></Card>
    <Card><CardHeader><CardTitle className="text-base">Motivos de cancelamento</CardTitle></CardHeader><CardContent className="space-y-1">{fb.length === 0 ? <p className="text-sm text-muted-foreground">Nenhum cancelamento registrado.</p> : fb.map((f) => (<div key={f.id} className="text-sm py-1 border-b"><Badge variant="secondary" className="mr-2">{f.plan_slug}</Badge>{f.reason} {f.comment && <span className="text-muted-foreground">· {f.comment}</span>}</div>))}</CardContent></Card>
  </div>);
}

const TITLES: Record<string, string> = {
  '': 'Visão geral', products: 'Produtos SaaS', finance: 'Financeiro', subscriptions: 'Assinaturas',
  clientes: 'Clientes', planos: 'Planos', offers: 'Promoções', cupons: 'Cupons',
  users: 'Usuários', support: 'Suporte', visitors: 'Visitantes', globo: 'Globo Interativo',
  monitoring: 'Monitoramento', seo: 'SEO', backup: 'Backup', api: 'API administrativa', logs: 'Logs & Auditoria', config: 'Configurações',
};

function Page({ k, children }: { k: string; children: React.ReactNode }) {
  return <AdminLayout title={TITLES[k]}>{children}</AdminLayout>;
}

const SUPER_ADMIN = 'contato@estevamsouza.com.br';

export default function AdminApp() {
  const { profile, loading } = useAuth();
  // Professores usam role 'admin' no app; o painel SaaS é restrito ao dono da plataforma.
  if (!loading && profile && profile.email !== SUPER_ADMIN) return <Navigate to="/dashboard" replace />;
  return (
    <Routes>
      <Route index element={<Page k=""><Overview /></Page>} />
      <Route path="products" element={<Page k="products"><Products /></Page>} />
      <Route path="finance" element={<Page k="finance"><Finance /></Page>} />
      <Route path="subscriptions" element={<Page k="subscriptions"><Subscriptions /></Page>} />
      <Route path="clientes" element={<Page k="clientes"><Clientes /></Page>} />
      <Route path="planos" element={<Page k="planos"><PlanosMod /></Page>} />
      <Route path="offers" element={<Page k="offers"><Offers /></Page>} />
      <Route path="cupons" element={<Page k="cupons"><Offers /></Page>} />
      <Route path="globo" element={<Page k="globo"><Globo /></Page>} />
      <Route path="config" element={<Page k="config"><ConfigMod /></Page>} />
      <Route path="users" element={<Page k="users"><UsersModule /></Page>} />
      <Route path="support" element={<Page k="support"><SupportAdmin /></Page>} />
      <Route path="visitors" element={<Page k="visitors"><Visitors /></Page>} />
      <Route path="monitoring" element={<Page k="monitoring"><Monitoring /></Page>} />
      <Route path="seo" element={<Page k="seo"><Seo /></Page>} />
      <Route path="backup" element={<Page k="backup"><Backup /></Page>} />
      <Route path="api" element={<Page k="api"><ApiModule /></Page>} />
      <Route path="logs" element={<Page k="logs"><Logs /></Page>} />
    </Routes>
  );
}
