import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard, Boxes, DollarSign, CreditCard, Tag, Ticket, Users, UserCheck, Layers,
  LifeBuoy, Globe2, Globe, Activity, Search, DatabaseBackup, Plug, ScrollText, Settings,
  ArrowLeft, LogOut, Menu, Shield,
} from 'lucide-react';

export const ADMIN_LINKS = [
  { to: '/painel-admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/painel-admin/products', label: 'SaaS', icon: Boxes },
  { to: '/painel-admin/users', label: 'Usuários', icon: Users },
  { to: '/painel-admin/clientes', label: 'Clientes', icon: UserCheck },
  { to: '/painel-admin/subscriptions', label: 'Assinaturas', icon: CreditCard },
  { to: '/painel-admin/planos', label: 'Planos', icon: Layers },
  { to: '/painel-admin/finance', label: 'Financeiro', icon: DollarSign },
  { to: '/painel-admin/visitors', label: 'Visitantes', icon: Globe2 },
  { to: '/painel-admin/globo', label: 'Globo Interativo', icon: Globe },
  { to: '/painel-admin/seo', label: 'SEO', icon: Search },
  { to: '/painel-admin/monitoring', label: 'Monitoramento', icon: Activity },
  { to: '/painel-admin/offers', label: 'Promoções', icon: Tag },
  { to: '/painel-admin/cupons', label: 'Cupons', icon: Ticket },
  { to: '/painel-admin/logs', label: 'Logs', icon: ScrollText },
  { to: '/painel-admin/backup', label: 'Backup', icon: DatabaseBackup },
  { to: '/painel-admin/api', label: 'API', icon: Plug },
  { to: '/painel-admin/support', label: 'Suporte', icon: LifeBuoy },
  { to: '/painel-admin/config', label: 'Configurações', icon: Settings },
];

export default function AdminLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const Sidebar = (
    <aside className="flex flex-col w-64 shrink-0 border-r border-border bg-card min-h-screen p-4">
      <Link to="/admin" className="flex items-center gap-2 px-2 mb-5">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-primary-glow"><Shield className="w-5 h-5 text-primary-foreground" /></div>
        <div className="leading-tight"><span className="text-lg font-bold">SecureVault</span><span className="block text-[10px] uppercase tracking-wide text-muted-foreground">Admin</span></div>
      </Link>
      <nav className="flex flex-col gap-0.5 flex-1 overflow-y-auto">
        {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => {
          const active = end ? pathname === to : pathname.startsWith(to);
          return (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
              }`}>
              <Icon className="w-4 h-4 shrink-0" /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border pt-3 mt-3 space-y-2">
        <Link to="/vault" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent/50"><ArrowLeft className="w-4 h-4" /> Painel do usuário</Link>
        <Link to="/" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent/50"><ArrowLeft className="w-4 h-4" /> Voltar ao site</Link>
        <div className="flex items-center gap-2 px-3"><span className="text-xs text-muted-foreground truncate flex-1">{user?.email}</span></div>
        <Button variant="outline" size="sm" className="w-full" onClick={signOut}><LogOut className="w-4 h-4 mr-2" /> Sair</Button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-background via-background to-primary/5">
      <div className="hidden lg:block">{Sidebar}</div>
      {open && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full overflow-y-auto">{Sidebar}</div>
        </div>
      )}
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur px-4 py-3">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu className="w-6 h-6" /></button>
            <h1 className="text-lg sm:text-xl font-bold">{title}</h1>
          </div>
          <div className="lg:hidden"><ThemeToggle /></div>
        </header>
        <div className="container mx-auto px-4 py-6 max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
