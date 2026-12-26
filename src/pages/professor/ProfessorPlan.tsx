import { useState } from 'react';
import { useSubscription } from '@/hooks/useSubscription';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Loader2, ExternalLink, ShieldCheck, RefreshCcw, Crown } from 'lucide-react';
import { toast } from 'sonner';

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const REASONS = ['Muito caro', 'Faltam recursos', 'Difícil de usar', 'Encontrei outra solução', 'Não preciso mais', 'Outro'];

export function ProfessorPlan() {
  const { plans, planSlug, status, isAdmin, cancelAtPeriodEnd, pendingPlanSlug, pendingEffectiveAt, currentPeriodEnd, checkout, openPortal, manage, loading, refresh } = useSubscription();
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [busy, setBusy] = useState<string | null>(null);
  const [showRefund, setShowRefund] = useState(false);
  const [reason, setReason] = useState('');
  const [comment, setComment] = useState('');

  const current = plans.find((p) => p.slug === planSlug);
  const isPaid = current && current.billing_type !== 'free';

  async function act(fn: () => Promise<any>, key: string) {
    setBusy(key);
    try { const r = await fn(); if (r?.message) toast.success(r.message); } catch (e: any) { toast.error(e.message); } finally { setBusy(null); }
  }

  async function requestRefund() {
    setBusy('refund');
    try {
      const { data: { user } } = await supabase.auth.getUser();
      // cancela e abre chamado de reembolso (processado pelo admin em até 7 dias)
      await manage('cancel', { reason: 'reembolso', comment });
      await supabase.from('support_messages').insert({
        user_id: user!.id, email: user!.email, priority: true,
        subject: `[Reembolso] Plano ${planSlug}`,
        message: `Pedido de reembolso (até 7 dias). Motivo: ${reason || '—'}. ${comment || ''}`,
      });
      toast.success('Pedido de reembolso registrado. Nossa equipe processa em até 7 dias.');
      setShowRefund(false); refresh();
    } catch (e: any) { toast.error(e.message); } finally { setBusy(null); }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2"><Crown className="size-6 text-blue-600" /> Meu plano</h1>
        <p className="text-muted-foreground">Gerencie sua assinatura: pagamento, upgrade, downgrade, cancelamento e reembolso.</p>
      </div>

      {loading ? <div className="flex justify-center py-16"><Loader2 className="size-8 animate-spin text-blue-600" /></div> : (
        <>
          <Card>
            <CardHeader><CardTitle className="text-lg">Sua assinatura</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl font-bold">{current?.name || planSlug}</span>
                <Badge variant={['active', 'trialing'].includes(status) ? 'default' : 'secondary'}>{status}</Badge>
                {isAdmin && <Badge className="bg-blue-600"><ShieldCheck className="size-3 mr-1" /> Acesso máximo</Badge>}
                {cancelAtPeriodEnd && <Badge variant="destructive">Cancelamento agendado</Badge>}
                {currentPeriodEnd && <span className="text-sm text-muted-foreground">Renova em {new Date(currentPeriodEnd).toLocaleDateString('pt-BR')}</span>}
              </div>
              {pendingPlanSlug && <p className="text-sm text-muted-foreground">Mudança para <strong className="capitalize">{pendingPlanSlug}</strong> agendada{pendingEffectiveAt ? ` para ${new Date(pendingEffectiveAt).toLocaleDateString('pt-BR')}` : ''}.</p>}
              {!isAdmin && isPaid && (
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button variant="outline" onClick={openPortal}><ExternalLink className="size-4 mr-2" /> Gerenciar pagamento</Button>
                  {cancelAtPeriodEnd
                    ? <Button variant="secondary" disabled={busy === 'r'} onClick={() => act(() => manage('reactivate'), 'r')}>Reativar</Button>
                    : <Button variant="ghost" className="text-destructive" disabled={busy === 'c'} onClick={() => act(() => manage('cancel', { reason: 'user_request' }), 'c')}>Cancelar assinatura</Button>}
                  <Button variant="outline" className="text-amber-700 border-amber-300" onClick={() => setShowRefund(!showRefund)}><RefreshCcw className="size-4 mr-2" /> Pedir reembolso (7 dias)</Button>
                </div>
              )}
              {showRefund && (
                <div className="mt-2 p-4 rounded-lg border bg-amber-50/50 space-y-3">
                  <p className="text-sm font-medium">Conte o motivo (nos ajuda a melhorar):</p>
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={reason} onChange={(e) => setReason(e.target.value)}>
                    <option value="">Selecione</option>{REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <textarea className="w-full rounded-md border border-input bg-background p-2.5 text-sm" rows={3} placeholder="Comentário (opcional)" value={comment} onChange={(e) => setComment(e.target.value)} />
                  <div className="flex gap-2">
                    <Button variant="destructive" size="sm" disabled={busy === 'refund'} onClick={requestRefund}>{busy === 'refund' ? <Loader2 className="size-4 animate-spin" /> : 'Solicitar reembolso'}</Button>
                    <Button variant="ghost" size="sm" onClick={() => setShowRefund(false)}>Voltar</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-3">
            <span className={cycle === 'monthly' ? 'font-semibold' : 'text-muted-foreground'}>Mensal</span>
            <button onClick={() => setCycle(cycle === 'monthly' ? 'yearly' : 'monthly')} className="relative w-14 h-7 rounded-full bg-blue-600/20">
              <span className={`absolute top-1 left-1 size-5 rounded-full bg-blue-600 transition-transform ${cycle === 'yearly' ? 'translate-x-7' : ''}`} />
            </button>
            <span className={cycle === 'yearly' ? 'font-semibold' : 'text-muted-foreground'}>Anual <Badge variant="secondary" className="ml-1">2 meses grátis</Badge></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {plans.map((p) => {
              const price = p.billing_type === 'free' ? 0 : cycle === 'yearly' ? p.yearly_price : p.monthly_price;
              const isCurrent = p.slug === planSlug;
              return (
                <Card key={p.slug} className={`relative flex flex-col ${p.highlight ? 'border-blue-600 border-2 shadow-lg' : ''}`}>
                  {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge className="bg-blue-600"><Star className="size-3 mr-1" /> Mais popular</Badge></div>}
                  <CardHeader>
                    <CardTitle>{p.name}</CardTitle>
                    <p className="text-sm text-muted-foreground min-h-[40px]">{p.description}</p>
                    <div className="pt-2"><span className="text-3xl font-bold">{p.billing_type === 'free' ? 'Grátis' : fmt(price)}</span>{p.billing_type !== 'free' && <span className="text-muted-foreground text-sm">/{cycle === 'yearly' ? 'ano' : 'mês'}</span>}</div>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <ul className="space-y-2 text-sm flex-1">{(p.features || []).slice(0, 6).map((f: string, i: number) => <li key={i} className="flex items-start gap-2"><Check className="size-4 text-blue-600 shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul>
                    <div className="pt-4">
                      {isCurrent ? <Button variant="outline" className="w-full" disabled>Plano atual</Button>
                        : p.billing_type === 'free' ? <Button variant="outline" className="w-full" disabled>Plano grátis</Button>
                        : isAdmin ? <Button variant="outline" className="w-full" disabled>Incluído</Button>
                        : <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={busy === p.slug} onClick={() => act(async () => { if (isPaid) return manage('change', { plan_slug: p.slug, cycle }); await checkout(p.slug, cycle); return {}; }, p.slug)}>
                            {busy === p.slug ? <Loader2 className="size-4 animate-spin" /> : (p.cta || 'Assinar')}
                          </Button>}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground text-center">Pagamento seguro via Stripe · 7 dias de teste nos planos pagos · reembolso em até 7 dias · downgrade agendado para o próximo ciclo · cancele quando quiser.</p>
        </>
      )}
    </div>
  );
}
