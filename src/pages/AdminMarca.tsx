import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

type Brand = {
  logo_site_px: number; logo_login_px: number; logo_dashboard_px: number; logo_admin_px: number;
  logo_stripe_px: number; favicon_px: number;
  company_name: string | null; company_email: string | null; company_phone: string | null;
  company_address: string | null; company_cnpj: string | null;
};

const DEFAULTS: Brand = {
  logo_site_px: 40, logo_login_px: 48, logo_dashboard_px: 36, logo_admin_px: 36,
  logo_stripe_px: 128, favicon_px: 32, company_name: "AlgoMaster", company_email: null,
  company_phone: null, company_address: null, company_cnpj: null,
};

const SIZES: { k: keyof Brand; label: string }[] = [
  { k: "logo_site_px", label: "Logo do site" },
  { k: "logo_login_px", label: "Logo do login/registro" },
  { k: "logo_dashboard_px", label: "Logo do dashboard" },
  { k: "logo_admin_px", label: "Logo do painel admin" },
  { k: "logo_stripe_px", label: "Logo dos produtos Stripe" },
  { k: "favicon_px", label: "Favicon" },
];
const INFO: { k: keyof Brand; label: string }[] = [
  { k: "company_name", label: "Nome da empresa" },
  { k: "company_email", label: "E-mail de contato" },
  { k: "company_phone", label: "Telefone" },
  { k: "company_cnpj", label: "CNPJ" },
  { k: "company_address", label: "Endereço" },
];

export default function AdminMarca() {
  const { isAdmin, loading } = useAuth();
  const [brand, setBrand] = useState<Brand>(DEFAULTS);
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");

  useEffect(() => {
    if (loading || !isAdmin) return;
    supabase.from("brand_settings").select("*").eq("id", 1).maybeSingle().then(({ data }) => {
      if (data) setBrand({ ...DEFAULTS, ...data });
    });
  }, [loading, isAdmin]);

  if (loading) return null;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    const { error } = await supabase.from("brand_settings").upsert({ id: 1, ...brand, updated_at: new Date().toISOString() });
    setState(error ? "error" : "done");
    if (!error) {
      const root = document.documentElement;
      root.style.setProperty("--logo-site", `${brand.logo_site_px}px`);
    }
  }

  const num = (k: keyof Brand) => (e: React.ChangeEvent<HTMLInputElement>) => setBrand((b) => ({ ...b, [k]: Number(e.target.value) }));
  const txt = (k: keyof Brand) => (e: React.ChangeEvent<HTMLInputElement>) => setBrand((b) => ({ ...b, [k]: e.target.value }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 text-slate-100">
      <h1 className="text-2xl font-bold">Marca e identidade visual</h1>
      <p className="mt-1 text-sm text-slate-400">Personalize o tamanho das logos e edite as informações institucionais.</p>
      <form onSubmit={save} className="mt-8 space-y-8">
        <section>
          <h2 className="mb-3 text-sm font-semibold">Tamanhos das logos e favicon</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SIZES.map((s) => (
              <label key={s.k} className="block">
                <span className="text-sm font-medium">{s.label} (px)</span>
                <input type="number" min={16} max={512} value={brand[s.k] as number} onChange={num(s.k)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-800 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-sm font-semibold">Informações institucionais</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {INFO.map((f) => (
              <label key={f.k} className="block">
                <span className="text-sm font-medium">{f.label}</span>
                <input type="text" value={(brand[f.k] as string) ?? ""} onChange={txt(f.k)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-slate-800 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
              </label>
            ))}
          </div>
        </section>
        {state === "error" && <p className="text-sm text-red-400">Não foi possível salvar.</p>}
        {state === "done" && <p className="text-sm text-emerald-400">Identidade visual salva.</p>}
        <button type="submit" disabled={state === "saving"}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {state === "saving" ? "Salvando..." : "Salvar identidade visual"}
        </button>
      </form>
    </div>
  );
}
