-- ====================================================================
-- Synthax Analyzer — SaaS schema (perfis + suporte + segurança + admin + core professor/alunos)
-- Idempotente. Roda sobre o billing da skill (plans/subscriptions/payment_events/cancellation_feedback).
-- ====================================================================

create extension if not exists "pgcrypto";

-- ---------- PROFILES ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, role text not null default 'user',  -- user(professor) | admin
  plan_slug text default 'inicial', referral_source text, onboarded boolean default false,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists plan_slug text default 'inicial';
alter table public.profiles add column if not exists referral_source text;
alter table public.profiles enable row level security;
drop policy if exists prof_self on public.profiles;
create policy prof_self on public.profiles for select using (auth.uid() = id or public.is_admin());
drop policy if exists prof_upd on public.profiles;
create policy prof_upd on public.profiles for update using (auth.uid() = id or public.is_admin());
drop policy if exists prof_ins on public.profiles;
create policy prof_ins on public.profiles for insert with check (auth.uid() = id);
drop policy if exists prof_admin on public.profiles;
create policy prof_admin on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles (id, email, full_name, referral_source)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'referral_source')
  on conflict (id) do nothing; return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
drop trigger if exists trg_touch_prof on public.profiles;
create trigger trg_touch_prof before update on public.profiles for each row execute function public.touch_updated_at();

-- ---------- CORE: turmas, alunos, matrículas (professor = owner) ----------
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, description text, active boolean default true,
  created_at timestamptz default now()
);
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, email text, phone text, class_id uuid references public.classes(id) on delete set null,
  status text default 'active', notes text, created_at timestamptz default now()
);
create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null, class_id uuid references public.classes(id) on delete set null,
  kind text default 'prova', max_score numeric default 10, created_at timestamptz default now()
);
create index if not exists idx_students_teacher on public.students(teacher_id);
create index if not exists idx_classes_teacher on public.classes(teacher_id);
do $$ declare t text; begin
  foreach t in array array['classes','students','assessments'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I_own on public.%I', t, t);
    execute format($p$create policy %I_own on public.%I for all using (teacher_id = auth.uid() or public.is_admin()) with check (teacher_id = auth.uid())$p$, t, t);
  end loop;
end $$;

-- cota por plano (alunos / turmas / provas no mês)
create or replace function public.synthax_limit(p_user uuid, p_key text)
returns int language plpgsql stable security definer set search_path=public as $$
declare v_slug text; v_limit int;
begin
  select coalesce(plan_slug,'inicial') into v_slug from public.subscriptions where user_id = p_user;
  select (limits->>p_key)::int into v_limit from public.plans where slug = coalesce(v_slug,'inicial');
  return coalesce(v_limit,-1);
end; $$;
create or replace function public.enforce_synthax_quota()
returns trigger language plpgsql security definer set search_path=public as $$
declare v_limit int; v_count int; v_key text; v_label text;
begin
  if tg_table_name='students' then v_key:='alunos'; v_label:='alunos';
  elsif tg_table_name='classes' then v_key:='turmas'; v_label:='turmas';
  elsif tg_table_name='assessments' then v_key:='provas_mes'; v_label:='provas/avaliações este mês';
  else return new; end if;
  v_limit := public.synthax_limit(new.teacher_id, v_key);
  if v_limit < 0 then return new; end if;
  if tg_table_name='assessments' then
    select count(*) into v_count from public.assessments where teacher_id=new.teacher_id and created_at >= date_trunc('month', now());
  elsif tg_table_name='students' then
    select count(*) into v_count from public.students where teacher_id=new.teacher_id;
  else select count(*) into v_count from public.classes where teacher_id=new.teacher_id; end if;
  if v_count >= v_limit then
    raise exception 'Limite do plano atingido: % (máx % no seu plano). Faça upgrade para continuar.', v_label, v_limit using errcode='P0001';
  end if; return new;
end; $$;
drop trigger if exists trg_q_students on public.students;
create trigger trg_q_students before insert on public.students for each row execute function public.enforce_synthax_quota();
drop trigger if exists trg_q_classes on public.classes;
create trigger trg_q_classes before insert on public.classes for each row execute function public.enforce_synthax_quota();
drop trigger if exists trg_q_assess on public.assessments;
create trigger trg_q_assess before insert on public.assessments for each row execute function public.enforce_synthax_quota();

-- ---------- SUPORTE ----------
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
  email text, subject text not null, message text not null, priority boolean default false,
  status text not null default 'open', admin_reply text, created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.support_messages enable row level security;
drop policy if exists sm_self on public.support_messages;
create policy sm_self on public.support_messages for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists sm_ins on public.support_messages;
create policy sm_ins on public.support_messages for insert with check (user_id = auth.uid());
drop policy if exists sm_admin on public.support_messages;
create policy sm_admin on public.support_messages for all using (public.is_admin()) with check (public.is_admin());

-- ---------- SEGURANÇA ----------
create table if not exists public.signup_log (id uuid primary key default gen_random_uuid(), ip text not null, email text, user_id uuid, created_at timestamptz default now());
create index if not exists idx_signup_ip on public.signup_log(ip, created_at desc);
alter table public.signup_log enable row level security;
drop policy if exists su_admin on public.signup_log; create policy su_admin on public.signup_log for select using (public.is_admin());
create table if not exists public.login_attempts (id bigint generated always as identity primary key, ip text, email text, success boolean default false, user_agent text, created_at timestamptz default now());
alter table public.login_attempts enable row level security;
drop policy if exists la_admin on public.login_attempts; create policy la_admin on public.login_attempts for select using (public.is_admin());

-- ---------- PAGAMENTOS ----------
create table if not exists public.payments (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete set null, stripe_invoice_id text unique, stripe_customer_id text, amount numeric(12,2) default 0, currency text default 'brl', status text, plan_slug text, period_start timestamptz, period_end timestamptz, invoice_url text, created_at timestamptz default now());
alter table public.payments enable row level security;
drop policy if exists pay_self on public.payments; create policy pay_self on public.payments for select using (user_id = auth.uid() or public.is_admin());

-- ---------- ADMIN MODULES ----------
create table if not exists public.visitor_events (id bigint generated always as identity primary key, product text default 'synthax', path text, ip text, country text, country_code text, city text, lat numeric, lng numeric, device text, browser text, os text, referer text, source text, created_at timestamptz default now());
alter table public.visitor_events enable row level security;
drop policy if exists vis_admin on public.visitor_events; create policy vis_admin on public.visitor_events for select using (public.is_admin());
create table if not exists public.saas_products (id uuid primary key default gen_random_uuid(), slug text unique, name text not null, description text, category text, status text default 'ativo', domain text, vercel_url text, repo_url text, supabase_ref text, supabase_url text, monthly_price numeric(10,2) default 0, yearly_price numeric(10,2) default 0, lifetime_price numeric(10,2) default 0, clients int default 0, mrr numeric(12,2) default 0, costs numeric(12,2) default 0, sort_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now());
alter table public.saas_products enable row level security;
drop policy if exists sp_admin on public.saas_products; create policy sp_admin on public.saas_products for all using (public.is_admin()) with check (public.is_admin());
create table if not exists public.saas_finance (id uuid primary key default gen_random_uuid(), product_id uuid references public.saas_products(id) on delete cascade, kind text not null, category text, description text, amount numeric(12,2) default 0, occurred_at date default current_date, created_at timestamptz default now());
alter table public.saas_finance enable row level security;
drop policy if exists sf_admin on public.saas_finance; create policy sf_admin on public.saas_finance for all using (public.is_admin()) with check (public.is_admin());
create table if not exists public.saas_offers (id uuid primary key default gen_random_uuid(), name text, code text, kind text default 'percent', value numeric(10,2) default 0, stripe_coupon_id text, active boolean default true, starts_at timestamptz, ends_at timestamptz, created_at timestamptz default now());
alter table public.saas_offers enable row level security;
drop policy if exists so_admin on public.saas_offers; create policy so_admin on public.saas_offers for all using (public.is_admin()) with check (public.is_admin());
create table if not exists public.seo_settings (id uuid primary key default gen_random_uuid(), product_id uuid, meta_title text, meta_description text, og_image text, twitter_card text default 'summary_large_image', canonical text, robots text default 'index, follow', sitemap_url text, ga_id text, gtm_id text, gsc_token text, updated_at timestamptz default now());
alter table public.seo_settings enable row level security;
drop policy if exists seo_admin on public.seo_settings; create policy seo_admin on public.seo_settings for all using (public.is_admin()) with check (public.is_admin());
create table if not exists public.monitoring_checks (id uuid primary key default gen_random_uuid(), service text not null, status text default 'unknown', latency_ms int, checked_at timestamptz default now());
alter table public.monitoring_checks enable row level security;
drop policy if exists mon_admin on public.monitoring_checks; create policy mon_admin on public.monitoring_checks for all using (public.is_admin()) with check (public.is_admin());
create table if not exists public.audit_logs (id bigint generated always as identity primary key, actor uuid, actor_email text, level text default 'info', action text not null, target text, meta jsonb default '{}'::jsonb, created_at timestamptz default now());
create index if not exists idx_audit_created on public.audit_logs(created_at desc);
alter table public.audit_logs enable row level security;
drop policy if exists au_admin on public.audit_logs; create policy au_admin on public.audit_logs for select using (public.is_admin());
create table if not exists public.api_keys (id uuid primary key default gen_random_uuid(), name text, key_hash text not null, prefix text, scopes text[] default '{}', active boolean default true, last_used_at timestamptz, created_at timestamptz default now());
alter table public.api_keys enable row level security;
drop policy if exists ak_admin on public.api_keys; create policy ak_admin on public.api_keys for all using (public.is_admin()) with check (public.is_admin());

-- ---------- GRANTS ----------
grant select, insert, update, delete on public.classes, public.students, public.assessments, public.support_messages to authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.payments to authenticated;
grant all on public.profiles, public.classes, public.students, public.assessments, public.support_messages, public.signup_log, public.login_attempts, public.payments, public.visitor_events, public.saas_products, public.saas_finance, public.saas_offers, public.seo_settings, public.monitoring_checks, public.audit_logs, public.api_keys to service_role;
