import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Plan {
  slug: string; name: string; description: string; billing_type: string;
  monthly_price: number; yearly_price: number; included_users: number;
  highlight: boolean; sort_order: number; cta: string; limits: Record<string, any>; features: string[];
}
const ADMIN_PLAN = 'enterprise';

async function apiPost(path: string, body: any) {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}) },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || json.error || 'Erro na requisição');
  return json;
}

export function useSubscription() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [info, setInfo] = useState<any>({
    plan: null, planSlug: 'inicial', status: 'active', billingCycle: 'free',
    isPro: false, isAdmin: false, cancelAtPeriodEnd: false, pendingPlanSlug: null,
    pendingEffectiveAt: null, currentPeriodEnd: null, email: '', fullName: '', loading: true,
  });

  const load = useCallback(async () => {
    const { data: planRows } = await supabase.from('plans').select('*').order('sort_order');
    const all = (planRows || []) as Plan[];
    setPlans(all);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setInfo((p: any) => ({ ...p, loading: false })); return; }
    const [{ data: prof }, { data: sub }] = await Promise.all([
      supabase.from('profiles').select('role,plan_slug,full_name').eq('id', user.id).maybeSingle(),
      supabase.from('subscriptions').select('*').eq('user_id', user.id).maybeSingle(),
    ]);
    const isAdmin = (prof as any)?.role === 'admin';
    const planSlug = isAdmin ? ADMIN_PLAN : ((sub as any)?.plan_slug ?? 'inicial');
    const plan = all.find((p) => p.slug === planSlug) ?? null;
    setInfo({
      plan, planSlug, status: isAdmin ? 'active' : ((sub as any)?.status ?? 'active'),
      billingCycle: (sub as any)?.billing_cycle ?? 'free',
      isPro: isAdmin || planSlug === 'pro' || planSlug === 'enterprise', isAdmin,
      cancelAtPeriodEnd: (sub as any)?.cancel_at_period_end ?? false,
      pendingPlanSlug: (sub as any)?.pending_plan_slug ?? null, pendingEffectiveAt: (sub as any)?.pending_effective_at ?? null,
      currentPeriodEnd: (sub as any)?.current_period_end ?? null,
      email: user.email, fullName: (prof as any)?.full_name ?? '', loading: false,
    });
  }, []);

  useEffect(() => { load(); }, [load]);

  const checkout = async (slug: string, cycle: 'monthly' | 'yearly' = 'monthly') => {
    const { url } = await apiPost('/api/checkout', { plan_slug: slug, cycle });
    if (url) window.location.href = url;
  };
  const openPortal = async () => { const { url } = await apiPost('/api/portal', {}); if (url) window.location.href = url; };
  const manage = async (action: string, body: any = {}) => { const j = await apiPost('/api/subscription', { action, ...body }); await load(); return j; };

  return { ...info, plans, refresh: load, checkout, openPortal, manage };
}
