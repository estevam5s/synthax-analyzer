import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Calendar, Clock } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  Home,
  LogOut,
  User,
  ArrowLeft,
  X,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MenuItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  menuItems: MenuItem[];
  userRole: 'aluno' | 'admin';
}

export function DashboardLayout({ children, menuItems, userRole }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();

  // Dashboard display preferences (per role)
  const storageDayKey = `dashboard_day_${userRole}`;
  const storageDurationKey = `dashboard_duration_${userRole}`;
  const sessionStartKey = `dashboard_session_start_${userRole}`;
  const lastSessionKey = `dashboard_last_session_${userRole}`;

  const getCurrentWeekday = () => {
    const days = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
    return days[new Date().getDay()];
  };

  const [selectedDay, setSelectedDay] = React.useState<string>(() => {
    try { return localStorage.getItem(storageDayKey) || getCurrentWeekday(); } catch { return getCurrentWeekday(); }
  });

  const [durationMinutes, setDurationMinutes] = React.useState<number>(() => {
    try { return Number(localStorage.getItem(storageDurationKey) || '0'); } catch { return 0; }
  });

  // Session tracking: seconds the user has spent on the dashboard during current visit
  const [secondsOnPanel, setSecondsOnPanel] = React.useState<number>(0);
  const sessionStartRef = React.useRef<number | null>(null);
  const accumulatedRef = React.useRef<number>(0); // seconds accumulated before current active period
  const intervalRef = React.useRef<number | null>(null);
  const expiryTimerRef = React.useRef<number | null>(null);

  // Save prefs to localStorage and setup expiry if duration > 0
  const savePrefs = (day: string, minutes: number) => {
    try {
      localStorage.setItem(storageDayKey, day);
      localStorage.setItem(storageDurationKey, String(minutes));
    } catch (e) {
      // ignore
    }
    setSelectedDay(day);
    setDurationMinutes(minutes);

    // clear previous timer
    if (expiryTimerRef.current) {
      window.clearTimeout(expiryTimerRef.current);
      expiryTimerRef.current = null;
    }

    if (minutes > 0) {
      expiryTimerRef.current = window.setTimeout(() => {
        try {
          localStorage.removeItem(storageDayKey);
          localStorage.removeItem(storageDurationKey);
        } catch (e) {}
        setSelectedDay('Segunda-feira');
        setDurationMinutes(0);
        expiryTimerRef.current = null;
      }, minutes * 60 * 1000);
    }
  };

  React.useEffect(() => {
    // re-create expiry timer if needed
    if (durationMinutes > 0) {
      if (expiryTimerRef.current) window.clearTimeout(expiryTimerRef.current);
      expiryTimerRef.current = window.setTimeout(() => {
        try {
          localStorage.removeItem(storageDayKey);
          localStorage.removeItem(storageDurationKey);
        } catch (e) {}
        setSelectedDay(getCurrentWeekday());
        setDurationMinutes(0);
        expiryTimerRef.current = null;
      }, durationMinutes * 60 * 1000);
    }

    // Session tracking initialization
    try {
      const storedAccum = Number(localStorage.getItem(lastSessionKey) || '0');
      // not used as accumulated across visits, we keep per-visit
    } catch {}

    // if there's a stored start (possible if page reloaded), resume from it
    const storedStart = Number(localStorage.getItem(sessionStartKey) || '0');
    if (storedStart) {
      sessionStartRef.current = storedStart;
      accumulatedRef.current = 0;
    } else {
      sessionStartRef.current = Date.now();
      try { localStorage.setItem(sessionStartKey, String(sessionStartRef.current)); } catch {}
    }

    const tick = () => {
      if (!sessionStartRef.current) return;
      const elapsed = Math.floor((Date.now() - sessionStartRef.current) / 1000) + accumulatedRef.current;
      setSecondsOnPanel(elapsed);
    };

    tick();
    intervalRef.current = window.setInterval(tick, 1000);

    const handleVisibility = () => {
      if (document.hidden) {
        // pause
        if (sessionStartRef.current) {
          accumulatedRef.current += Math.floor((Date.now() - sessionStartRef.current) / 1000);
        }
        if (intervalRef.current) { window.clearInterval(intervalRef.current); intervalRef.current = null; }
        sessionStartRef.current = null;
        try { localStorage.removeItem(sessionStartKey); } catch {}
      } else {
        // resume
        sessionStartRef.current = Date.now();
        try { localStorage.setItem(sessionStartKey, String(sessionStartRef.current)); } catch {}
        if (!intervalRef.current) intervalRef.current = window.setInterval(tick, 1000);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    const beforeUnload = () => {
      const final = (sessionStartRef.current ? Math.floor((Date.now() - sessionStartRef.current) / 1000) : 0) + accumulatedRef.current;
      try { localStorage.setItem(lastSessionKey, String(final)); } catch {}
      try { localStorage.removeItem(sessionStartKey); } catch {}
    };

    window.addEventListener('beforeunload', beforeUnload);

    return () => {
      if (expiryTimerRef.current) { window.clearTimeout(expiryTimerRef.current); expiryTimerRef.current = null; }
      if (intervalRef.current) { window.clearInterval(intervalRef.current); intervalRef.current = null; }
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('beforeunload', beforeUnload);
      const final = (sessionStartRef.current ? Math.floor((Date.now() - sessionStartRef.current) / 1000) : 0) + accumulatedRef.current;
      try { localStorage.setItem(lastSessionKey, String(final)); } catch {}
      try { localStorage.removeItem(sessionStartKey); } catch {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDuration = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/auth');
  };

  const isActiveRoute = (path: string) => {
    if (path === '/dashboard' || path === '/dashboard/aluno') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20px 20px, white 2px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Logo / Brand Section */}
      <div className="relative p-6 border-b border-white/10 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white tracking-tight">
                AlgoMaster
              </h2>
              <p className="text-xs text-blue-100 mt-1.5 font-medium">
                {userRole === 'admin' ? 'Painel do Professor' : 'Painel do Aluno'}
              </p>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="flex-1 flex justify-center">
              <h2 className="text-2xl font-bold text-white">A</h2>
            </div>
          )}
          {isMobile ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-white hover:bg-white/10"
              title={sidebarCollapsed ? "Expandir menu" : "Recolher menu"}
            >
              {sidebarCollapsed ? (
                <ChevronsRight className="h-5 w-5" />
              ) : (
                <ChevronsLeft className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 min-h-0 p-4 space-y-1.5 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        {menuItems.map((item) => {
          const isActive = isActiveRoute(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "group flex items-center gap-3 rounded-xl transition-all duration-300 relative overflow-hidden",
                sidebarCollapsed ? "px-3 py-3.5 justify-center" : "px-4 py-3.5",
                isActive
                  ? "bg-white text-blue-700 shadow-xl shadow-blue-900/30"
                  : "text-blue-50 hover:bg-white/10 hover:text-white hover:translate-x-1"
              )}
              title={sidebarCollapsed ? item.label : undefined}
            >
              {/* Active Indicator */}
              {isActive && !sidebarCollapsed && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full" />
              )}

              <div className={cn(
                "transition-transform duration-300",
                isActive ? "scale-110" : "group-hover:scale-110"
              )}>
                {item.icon}
              </div>
              {!sidebarCollapsed && (
                <span className="font-semibold text-sm tracking-wide">{item.label}</span>
              )}

              {/* Hover Effect */}
              {!isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile Section */}
      <div className="relative p-4 border-t border-white/10 backdrop-blur-sm">
        <div className={cn(
          "flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/15 transition-all duration-300 group cursor-pointer",
          sidebarCollapsed ? "px-3 py-3 justify-center" : "px-3 py-3"
        )}>
          <Avatar className="h-11 w-11 border-2 border-white/30 ring-2 ring-white/10 transition-transform duration-300 group-hover:scale-105">
            <AvatarImage src={profile?.avatar_url || ''} />
            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white font-bold">
              {profile?.nome_completo?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">
                {profile?.nome_completo || 'Usuário'}
              </p>
              <p className="text-xs text-blue-200 truncate">{profile?.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:block shadow-2xl relative z-10 transition-all duration-300 sticky top-0 h-screen self-start",
        sidebarCollapsed ? "w-20" : "w-72"
      )}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-72 border-0">
          <SidebarContent isMobile />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-0 z-20">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12 py-4">
            {/* Left side - Hamburger Menu & Back to Site */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 rounded-xl"
              >
                <Menu className="h-6 w-6" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/home')}
                className="text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 rounded-xl font-semibold shadow-sm hover:shadow"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar ao Site
              </Button>
            </div>

            {/* Center - Page Indicator (optional, can add breadcrumbs here) */}
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-500">
                Bem-vindo de volta, <span className="text-blue-600 font-bold">{profile?.nome_completo?.split(' ')[0]}</span>
              </p>
            </div>

            {/* Right side - Dashboard Day / Duration Settings */}
            <div className="hidden sm:flex items-center gap-3 mr-2">
              <div className="flex flex-col items-end">
                <div className="text-sm text-gray-600">{selectedDay}</div>
                <div className="text-xs text-gray-400">Tempo no painel: <span className="text-gray-600 font-medium">{formatDuration(secondsOnPanel)}</span></div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                    <Calendar className="h-5 w-5 text-gray-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mr-4 mt-2 p-3" align="end">
                  <DropdownMenuLabel className="pb-2">Exibir no dia</DropdownMenuLabel>
                  <div className="space-y-2">
                    <Select onValueChange={(v) => setSelectedDay(v)} defaultValue={selectedDay}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Dia da semana" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Segunda-feira">Segunda-feira</SelectItem>
                        <SelectItem value="Terça-feira">Terça-feira</SelectItem>
                        <SelectItem value="Quarta-feira">Quarta-feira</SelectItem>
                        <SelectItem value="Quinta-feira">Quinta-feira</SelectItem>
                        <SelectItem value="Sexta-feira">Sexta-feira</SelectItem>
                        <SelectItem value="Sábado">Sábado</SelectItem>
                        <SelectItem value="Domingo">Domingo</SelectItem>
                      </SelectContent>
                    </Select>

                    <div>
                      <label className="text-xs text-gray-500">Tempo (minutos, 0 = indefinido)</label>
                      <div className="mt-1 flex gap-2">
                        <Input
                          type="number"
                          min={0}
                          value={durationMinutes}
                          onChange={(e) => setDurationMinutes(Number(e.target.value))}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => savePrefs(selectedDay, Number(durationMinutes || 0))}
                        >
                          <Clock className="h-4 w-4 mr-2" />Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right side - User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-11 w-11 rounded-full ring-2 ring-blue-100 hover:ring-blue-200 transition-all duration-300"
                >
                  <Avatar className="h-11 w-11 shadow-lg">
                    <AvatarImage src={profile?.avatar_url || ''} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-700 text-white font-bold">
                      {profile?.nome_completo?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 bg-green-500 border-2 border-white rounded-full" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 mr-4 mt-2 p-2" align="end">
                <DropdownMenuLabel className="pb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={profile?.avatar_url || ''} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
                        {profile?.nome_completo?.charAt(0).toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{profile?.nome_completo}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{profile?.email}</p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate(userRole === 'admin' ? '/dashboard/perfil' : '/dashboard/aluno/perfil')}
                  className="cursor-pointer rounded-lg py-2.5"
                >
                  <User className="mr-2 h-4 w-4 text-blue-600" />
                  <span className="font-medium">Meu Perfil</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => navigate('/home')}
                  className="cursor-pointer rounded-lg py-2.5"
                >
                  <Home className="mr-2 h-4 w-4 text-blue-600" />
                  <span className="font-medium">Página Inicial</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600 cursor-pointer rounded-lg py-2.5 focus:bg-red-50 focus:text-red-700"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span className="font-medium">Sair da Conta</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8">
            <div className="animate-fadeIn">
              {children}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
