import AdminPanelPortable from "./AdminPanelPortable";

export default function AdminPortableClient() {
  return (
    <AdminPanelPortable
      appName="Synthax Analyzer"
      accent="#6366f1"
      supabaseUrl={import.meta.env.VITE_SUPABASE_URL}
      supabaseAnonKey={import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}
      homeUrl="/"
      dashboardUrl="/dashboard"
    />
  );
}
