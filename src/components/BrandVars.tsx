import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

// Lê brand_settings (leitura pública) e aplica os tamanhos como CSS vars no :root.
export function BrandVars() {
  useEffect(() => {
    let active = true;
    supabase
      .from("brand_settings")
      .select("logo_site_px,logo_login_px,logo_dashboard_px,logo_admin_px")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (!active || !data) return;
        const root = document.documentElement;
        if (data.logo_site_px) root.style.setProperty("--logo-site", `${data.logo_site_px}px`);
        if (data.logo_login_px) root.style.setProperty("--logo-login", `${data.logo_login_px}px`);
        if (data.logo_dashboard_px) root.style.setProperty("--logo-dashboard", `${data.logo_dashboard_px}px`);
        if (data.logo_admin_px) root.style.setProperty("--logo-admin", `${data.logo_admin_px}px`);
      });
    return () => { active = false; };
  }, []);
  return null;
}

export default BrandVars;
