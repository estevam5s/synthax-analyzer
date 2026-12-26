import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Sparkles,
  Download,
  Star,
  Zap,
  CheckCircle2,
  Globe,
  Lock,
  Wifi,
  Bell,
  BarChart3,
  BookOpen,
  Code2,
  Trophy,
  Users,
  Clock,
  Shield,
  Palette,
  RefreshCw,
  FileText,
  Brain
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const AppMobile = () => {
  const [activeScreen, setActiveScreen] = useState<'home' | 'lessons' | 'progress' | 'achievements' | 'community'>('home');
  const [scrollPosition, setScrollPosition] = useState(0);
  const [expandedLesson, setExpandedLesson] = useState<number | null>(null);

  useEffect(() => {
    document.title = "App Mobile — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Aplicativo mobile do AlgoMaster. Aprenda algoritmos em qualquer lugar com nosso app para Android. Download grátis!");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  const handleDownloadAPK = () => {
    toast.success("Iniciando download do AlgoMaster para Android...");
    // Download direto do APK do diretório public
    const link = document.createElement('a');
    link.href = '/app/synthax-analyzer.apk';
    link.download = 'AlgoMaster-Android.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const features = [
    {
      icon: BookOpen,
      title: "Aulas Completas",
      description: "Acesso total a todas as aulas de algoritmos, estruturas de dados e análise de complexidade",
      color: "text-blue-500"
    },
    {
      icon: Code2,
      title: "Editor de Código",
      description: "Pratique código diretamente no app com syntax highlighting e execução em tempo real",
      color: "text-green-500"
    },
    {
      icon: BarChart3,
      title: "Análise de Progresso",
      description: "Dashboard completo com gráficos de desempenho e estatísticas de aprendizado",
      color: "text-purple-500"
    },
    {
      icon: Trophy,
      title: "Sistema de Conquistas",
      description: "Ganhe badges e recompensas ao completar desafios e alcançar metas de estudo",
      color: "text-yellow-500"
    },
    {
      icon: Wifi,
      title: "Modo Offline",
      description: "Baixe aulas e exercícios para estudar sem conexão com a internet",
      color: "text-cyan-500"
    },
    {
      icon: Bell,
      title: "Notificações Inteligentes",
      description: "Receba lembretes personalizados de estudo e alertas de novas aulas",
      color: "text-orange-500"
    },
    {
      icon: Zap,
      title: "Sincronização Automática",
      description: "Seu progresso sincroniza automaticamente entre todos os dispositivos",
      color: "text-pink-500"
    },
    {
      icon: Palette,
      title: "Temas Personalizáveis",
      description: "Escolha entre modo claro, escuro ou personalize as cores do seu app",
      color: "text-indigo-500"
    },
    {
      icon: Users,
      title: "Comunidade Ativa",
      description: "Participe de discussões, fóruns e tire dúvidas com outros estudantes",
      color: "text-red-500"
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Criptografia ponta a ponta e autenticação de dois fatores disponível",
      color: "text-emerald-500"
    },
    {
      icon: Clock,
      title: "Estudo Cronometrado",
      description: "Timer integrado e técnica Pomodoro para otimizar suas sessões de estudo",
      color: "text-violet-500"
    },
    {
      icon: FileText,
      title: "Notas e Anotações",
      description: "Faça anotações durante as aulas e organize seu conteúdo de estudo",
      color: "text-teal-500"
    }
  ];

  const coreFeatures = [
    {
      icon: Smartphone,
      title: "Interface Nativa",
      description: "Design otimizado especificamente para Android, seguindo Material Design 3 para uma experiência fluida e familiar."
    },
    {
      icon: RefreshCw,
      title: "Atualizações OTA",
      description: "Receba atualizações over-the-air sem precisar reinstalar o app, com novos conteúdos e melhorias constantes."
    },
    {
      icon: Lock,
      title: "Privacidade Garantida",
      description: "Seus dados nunca são compartilhados. Estudo offline significa zero rastreamento quando você preferir."
    },
    {
      icon: Globe,
      title: "Multi-idioma",
      description: "Disponível em Português, Inglês e Espanhol, com mais idiomas em desenvolvimento."
    }
  ];

  const benefits = [
    "✓ Acesso completo a +100 aulas de algoritmos",
    "✓ Editor de código integrado com 15+ linguagens",
    "✓ Mais de 500 exercícios práticos",
    "✓ Visualizações interativas de algoritmos",
    "✓ Quiz e testes de conhecimento",
    "✓ Certificados de conclusão",
    "✓ Suporte técnico prioritário",
    "✓ Sem anúncios ou interrupções",
    "✓ Atualizações gratuitas para sempre",
    "✓ Backup automático na nuvem",
    "✓ Modo picture-in-picture para vídeos",
    "✓ Widget de progresso na tela inicial"
  ];

  const stats = [
    { label: "Downloads", value: "150k+", icon: Download, color: "text-blue-500" },
    { label: "Avaliação", value: "4.9", icon: Star, color: "text-yellow-500" },
    { label: "Usuários Ativos", value: "45k+", icon: Users, color: "text-green-500" },
    { label: "Países", value: "120+", icon: Globe, color: "text-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Section with Phone Mockup */}
      <section className="container mx-auto px-4 py-20 md:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-accent/20 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-semibold">Aplicativo Mobile Oficial</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-primary dark:text-primary font-bold">
                Domine Algoritmos
              </span>
              <br />
              <span className="text-foreground dark:text-white">Em Qualquer Lugar</span>
            </h1>

            <p className="text-xl text-foreground dark:text-white/70 mb-8 max-w-2xl leading-relaxed">
              Transforme seu tempo livre em conhecimento com o AlgoMaster Android.
              Aprenda algoritmos, estruturas de dados e análise de complexidade
              de forma prática e interativa, direto do seu smartphone.
            </p>

            {/* Android Download Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                size="lg"
                onClick={handleDownloadAPK}
                className="gap-3 h-14 px-8 text-lg bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 shadow-xl hover:shadow-2xl transition-all group"
              >
                {/* Android Icon SVG */}
                <svg
                  className="h-6 w-6 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.523 15.341c-.821 0-1.488.667-1.488 1.488s.667 1.488 1.488 1.488c.821 0 1.488-.667 1.488-1.488s-.667-1.488-1.488-1.488zm-11.046 0c-.821 0-1.488.667-1.488 1.488s.667 1.488 1.488 1.488c.821 0 1.488-.667 1.488-1.488s-.667-1.488-1.488-1.488zM4.045 22.989C4.045 23.543 4.502 24 5.056 24h.989c.554 0 1.011-.457 1.011-1.011v-6.262c0-.554-.457-1.011-1.011-1.011h-.989c-.554 0-1.011.457-1.011 1.011v6.262zm13.989-6.262c0-.554.457-1.011 1.011-1.011h.989c.554 0 1.011.457 1.011 1.011v6.262c0 .554-.457 1.011-1.011 1.011h-.989c-.554 0-1.011-.457-1.011-1.011v-6.262zM5.033 14.704c0 .554.457 1.011 1.011 1.011h11.912c.554 0 1.011-.457 1.011-1.011V9.443c0-.554-.457-1.011-1.011-1.011H6.044c-.554 0-1.011.457-1.011 1.011v5.261zM15.634 2.014l1.388-2.014c.167-.238.111-.564-.125-.731-.237-.167-.564-.111-.731.125l-1.443 2.097c-1.005-.449-2.125-.702-3.306-.702-1.181 0-2.301.253-3.306.702L6.668.394C6.501.156 6.175.1 5.937.267c-.237.167-.292.493-.125.731l1.388 2.014C5.302 3.884 4.045 5.739 4.045 7.882h15.91c0-2.143-1.257-3.998-3.321-5.868zM8.511 5.341c-.403 0-.731-.328-.731-.731s.328-.731.731-.731.731.328.731.731-.328.731-.731.731zm6.978 0c-.403 0-.731-.328-.731-.731s.328-.731.731-.731.731.328.731.731-.328.731-.731.731z"/>
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-xs opacity-90 font-normal">Baixar para</span>
                  <span className="font-bold">Android</span>
                </div>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-2 h-14 px-8 text-lg border-2 hover:bg-primary/5"
              >
                <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                4.9 na Play Store
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-foreground dark:text-white/60 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-foreground dark:text-white/70">Grátis para baixar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-foreground dark:text-white/70">98 MB</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-foreground dark:text-white/70">Android 8.0+</span>
              </div>
            </div>
          </div>

          {/* Right - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end phone-mockup">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl opacity-50" />

            {/* Phone Frame */}
            <div className="relative z-10 w-full max-w-[320px] mx-auto">
              {/* Phone body */}
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-3 shadow-2xl border-8 border-gray-800">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20" />

                {/* Screen */}
                <div className="relative bg-background rounded-[2.5rem] overflow-hidden aspect-[9/19] shadow-inner">
                  {/* Status bar */}
                  <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/50 to-transparent z-10 flex items-center justify-between px-8 text-white text-xs">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <Wifi className="h-4 w-4" />
                      <div className="flex gap-0.5">
                        <div className="w-1 h-3 bg-white rounded" />
                        <div className="w-1 h-3 bg-white rounded" />
                        <div className="w-1 h-3 bg-white rounded" />
                        <div className="w-1 h-3 bg-white/50 rounded" />
                      </div>
                    </div>
                  </div>

                  {/* App Content - Interactive */}
                  <div className="h-full bg-gradient-to-br from-primary/10 via-background to-accent/10 overflow-hidden">
                    {/* Content Container with Scroll */}
                    <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                      <div className="p-6 pt-16 pb-20">
                        {/* App Header */}
                        <div className="flex items-center justify-between mb-8">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary rounded-xl">
                              <Brain className="h-6 w-6 text-primary-foreground" />
                            </div>
                            <div>
                              <h3 className="font-bold text-foreground dark:text-white">AlgoMaster</h3>
                              <p className="text-xs text-foreground dark:text-white/60">
                                {activeScreen === 'home' && 'Seu progresso'}
                                {activeScreen === 'lessons' && 'Suas aulas'}
                                {activeScreen === 'progress' && 'Estatísticas'}
                                {activeScreen === 'achievements' && 'Conquistas'}
                                {activeScreen === 'community' && 'Comunidade'}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => toast.info('Notificações ativadas!')}
                            className="hover:scale-110 transition-transform active:scale-95"
                          >
                            <Bell className="h-5 w-5 text-foreground dark:text-white/50" />
                          </button>
                        </div>

                        {/* Screen Content */}
                        {activeScreen === 'home' && (
                          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            {/* Progress Card */}
                            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium">Curso Atual</span>
                                  <Badge variant="secondary" className="text-xs">75%</Badge>
                                </div>
                                <h4 className="font-bold mb-3">Estruturas de Dados</h4>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                  <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000" />
                                </div>
                                <p className="text-xs text-foreground dark:text-white/60 mt-2">15 de 20 aulas concluídas</p>
                              </CardContent>
                            </Card>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { icon: BookOpen, value: 42, label: 'Aulas', color: 'blue' },
                                { icon: Trophy, value: 28, label: 'Badges', color: 'green' },
                                { icon: Clock, value: '156h', label: 'Estudo', color: 'purple' }
                              ].map((stat, i) => (
                                <Card
                                  key={i}
                                  className={`border-0 bg-${stat.color}-500/10 cursor-pointer hover:scale-105 transition-transform active:scale-95`}
                                  onClick={() => toast.success(`${stat.value} ${stat.label}!`)}
                                >
                                  <CardContent className="p-3 text-center">
                                    <stat.icon className={`h-5 w-5 text-${stat.color}-500 mx-auto mb-1`} />
                                    <p className="text-lg font-bold">{stat.value}</p>
                                    <p className="text-xs text-foreground dark:text-white/60">{stat.label}</p>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>

                            {/* Recent Activity */}
                            <div className="space-y-2">
                              <h4 className="text-sm font-semibold mb-3">Atividade Recente</h4>
                              {[
                                { title: "Quick Sort", time: "Há 2 horas", icon: Code2, color: "text-green-500", completed: true },
                                { title: "Árvores Binárias", time: "Ontem", icon: BookOpen, color: "text-blue-500", completed: true },
                                { title: "Grafos", time: "2 dias atrás", icon: Code2, color: "text-purple-500", completed: false }
                              ].map((activity, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-3 bg-card p-3 rounded-lg border border-border/50 cursor-pointer hover:bg-accent/5 transition-colors active:scale-[0.98]"
                                  onClick={() => toast.success(`Abrindo: ${activity.title}`)}
                                >
                                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{activity.title}</p>
                                    <p className="text-xs text-foreground dark:text-white/60">{activity.time}</p>
                                  </div>
                                  {activity.completed && <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />}
                                </div>
                              ))}
                            </div>

                            {/* Continue Learning Button */}
                            <button
                              onClick={() => setActiveScreen('lessons')}
                              className="w-full p-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all active:scale-95 shadow-lg"
                            >
                              Continuar Aprendendo →
                            </button>
                          </div>
                        )}

                        {activeScreen === 'lessons' && (
                          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h4 className="text-sm font-semibold mb-4">Suas Aulas</h4>
                            {[
                              { title: "Introdução a Algoritmos", progress: 100, lessons: 8, color: 'green' },
                              { title: "Estruturas de Dados", progress: 75, lessons: 20, color: 'blue' },
                              { title: "Algoritmos de Ordenação", progress: 60, lessons: 12, color: 'purple' },
                              { title: "Grafos e Árvores", progress: 30, lessons: 15, color: 'orange' },
                              { title: "Programação Dinâmica", progress: 0, lessons: 10, color: 'red' }
                            ].map((course, i) => (
                              <Card
                                key={i}
                                className={`border-${course.color}-500/20 cursor-pointer hover:border-${course.color}-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] ${expandedLesson === i ? 'ring-2 ring-primary' : ''}`}
                                onClick={() => setExpandedLesson(expandedLesson === i ? null : i)}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                      <h5 className="font-semibold text-sm mb-1">{course.title}</h5>
                                      <p className="text-xs text-foreground dark:text-white/60">{course.lessons} aulas</p>
                                    </div>
                                    <Badge variant={course.progress === 100 ? 'default' : 'secondary'} className="text-xs">
                                      {course.progress}%
                                    </Badge>
                                  </div>
                                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                    <div
                                      className={`h-full bg-${course.color}-500 rounded-full transition-all duration-500`}
                                      style={{ width: `${course.progress}%` }}
                                    />
                                  </div>
                                  {expandedLesson === i && (
                                    <button
                                      className="w-full mt-3 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toast.success(`Iniciando: ${course.title}`);
                                      }}
                                    >
                                      {course.progress === 0 ? 'Começar Curso' : 'Continuar'}
                                    </button>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        )}

                        {activeScreen === 'progress' && (
                          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h4 className="text-sm font-semibold mb-4">Suas Estatísticas</h4>

                            {/* Weekly Progress */}
                            <Card className="border-primary/20">
                              <CardContent className="p-4">
                                <h5 className="text-sm font-semibold mb-4">Progresso Semanal</h5>
                                <div className="flex items-end justify-between gap-1 h-32">
                                  {[40, 65, 45, 80, 95, 70, 85].map((height, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                      <div
                                        className="w-full bg-gradient-to-t from-primary to-accent rounded-t transition-all duration-500 hover:opacity-80 cursor-pointer"
                                        style={{ height: `${height}%` }}
                                        onClick={() => toast.info(`${height}% completado`)}
                                      />
                                      <span className="text-[10px] text-foreground dark:text-white/60">
                                        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][i]}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { label: 'Sequência', value: '12 dias', icon: Zap, color: 'orange' },
                                { label: 'Média Diária', value: '2.5h', icon: Clock, color: 'blue' },
                                { label: 'Exercícios', value: '156', icon: Code2, color: 'green' },
                                { label: 'Conquistas', value: '28/50', icon: Trophy, color: 'purple' }
                              ].map((stat, i) => (
                                <Card
                                  key={i}
                                  className={`border-${stat.color}-500/20 cursor-pointer hover:scale-105 transition-transform active:scale-95`}
                                  onClick={() => toast.info(stat.label)}
                                >
                                  <CardContent className="p-4 text-center">
                                    <stat.icon className={`h-6 w-6 text-${stat.color}-500 mx-auto mb-2`} />
                                    <p className="text-xl font-bold">{stat.value}</p>
                                    <p className="text-xs text-foreground dark:text-white/60">{stat.label}</p>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeScreen === 'achievements' && (
                          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h4 className="text-sm font-semibold mb-4">Suas Conquistas</h4>
                            {[
                              { title: 'Primeira Aula', desc: 'Complete sua primeira aula', unlocked: true, icon: '🎓' },
                              { title: 'Sequência de 7 Dias', desc: 'Estude por 7 dias seguidos', unlocked: true, icon: '🔥' },
                              { title: 'Mestre em Ordenação', desc: 'Complete todos os algoritmos de ordenação', unlocked: true, icon: '⚡' },
                              { title: '100 Exercícios', desc: 'Resolva 100 exercícios', unlocked: true, icon: '💯' },
                              { title: 'Sequência de 30 Dias', desc: 'Estude por 30 dias seguidos', unlocked: false, icon: '🏆' },
                              { title: 'Mestre em Grafos', desc: 'Complete todos os algoritmos de grafos', unlocked: false, icon: '🌐' }
                            ].map((achievement, i) => (
                              <Card
                                key={i}
                                className={`${achievement.unlocked ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-border/50 opacity-60'} cursor-pointer hover:scale-[1.02] transition-all active:scale-[0.98]`}
                                onClick={() => toast.info(achievement.desc)}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`text-3xl ${!achievement.unlocked && 'grayscale'}`}>
                                      {achievement.icon}
                                    </div>
                                    <div className="flex-1">
                                      <h5 className="font-semibold text-sm">{achievement.title}</h5>
                                      <p className="text-xs text-foreground dark:text-white/60">{achievement.desc}</p>
                                    </div>
                                    {achievement.unlocked && (
                                      <CheckCircle2 className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        )}

                        {activeScreen === 'community' && (
                          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h4 className="text-sm font-semibold mb-4">Comunidade</h4>
                            {[
                              { user: 'João Silva', topic: 'Dúvida sobre Quick Sort', time: '5 min', replies: 3, color: 'blue' },
                              { user: 'Maria Santos', topic: 'Complexidade de Algoritmos', time: '15 min', replies: 7, color: 'green' },
                              { user: 'Pedro Costa', topic: 'Árvores Binárias vs AVL', time: '1h', replies: 12, color: 'purple' },
                              { user: 'Ana Oliveira', topic: 'Dicas para Programação Dinâmica', time: '2h', replies: 5, color: 'orange' }
                            ].map((post, i) => (
                              <Card
                                key={i}
                                className="border-border/50 cursor-pointer hover:border-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                onClick={() => toast.success(`Abrindo tópico: ${post.topic}`)}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start gap-3">
                                    <div className={`w-10 h-10 rounded-full bg-${post.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                                      <Users className={`h-5 w-5 text-${post.color}-500`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h5 className="font-semibold text-sm truncate">{post.topic}</h5>
                                      <p className="text-xs text-foreground dark:text-white/60">por {post.user}</p>
                                      <div className="flex items-center gap-3 mt-2 text-xs text-foreground dark:text-white/60">
                                        <span>{post.time} atrás</span>
                                        <span>•</span>
                                        <span>{post.replies} respostas</span>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom navigation - Interactive */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-sm border-t border-border flex items-center justify-around px-6 z-20">
                    {[
                      { id: 'home', icon: BookOpen, label: 'Início' },
                      { id: 'lessons', icon: Code2, label: 'Aulas' },
                      { id: 'progress', icon: BarChart3, label: 'Progresso' },
                      { id: 'achievements', icon: Trophy, label: 'Troféus' },
                      { id: 'community', icon: Users, label: 'Comunidade' }
                    ].map((nav) => (
                      <button
                        key={nav.id}
                        onClick={() => setActiveScreen(nav.id as any)}
                        className={`flex flex-col items-center gap-1 transition-all hover:scale-110 active:scale-95 ${
                          activeScreen === nav.id ? 'text-primary' : 'text-foreground dark:text-white/60'
                        }`}
                      >
                        <nav.icon className="h-5 w-5" />
                        {activeScreen === nav.id && (
                          <div className="w-1 h-1 bg-primary rounded-full animate-in fade-in zoom-in duration-200" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
              <CardContent className="pt-8 pb-6">
                <div className="relative inline-block mb-4">
                  <div className={`absolute inset-0 ${stat.color.replace('text-', 'bg-')}/20 blur-xl`} />
                  <stat.icon className={`h-10 w-10 ${stat.color} relative z-10`} />
                </div>
                <div className="text-4xl font-bold text-primary dark:text-primary font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground dark:text-white/60 font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Core Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1">
            Por que escolher o AlgoMaster
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Recursos <span className="text-primary dark:text-primary font-bold">Essenciais</span>
          </h2>
          <p className="text-foreground dark:text-white/60 text-lg max-w-2xl mx-auto">
            Tudo que você precisa para dominar algoritmos e estruturas de dados
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {coreFeatures.map((feature, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-xl hover:-translate-y-2 duration-300 group">
              <CardHeader className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>
                <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* All Features Grid */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              Funcionalidades Completas
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tudo em <span className="text-primary dark:text-primary font-bold">Um Só Lugar</span>
            </h2>
            <p className="text-foreground dark:text-white/60 text-lg max-w-2xl mx-auto">
              Descubra todas as ferramentas e recursos que vão acelerar seu aprendizado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1 duration-300 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br from-${feature.color.split('-')[1]}-500/10 to-${feature.color.split('-')[1]}-500/5`}>
                      <feature.icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-xs leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Checklist */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              O Que Você Recebe
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Acesso <span className="text-primary dark:text-primary font-bold">Premium</span> Incluído
            </h2>
            <p className="text-foreground dark:text-white/60 text-lg">
              Download grátis com todos os recursos desbloqueados
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-card p-5 rounded-xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-md group">
                <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-base font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 mb-20">
        <Card className="bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground border-0 shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <CardContent className="p-12 md:p-16 text-center relative z-10">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-white/20 blur-2xl" />
              <Smartphone className="h-20 w-20 mx-auto opacity-90 relative z-10" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Pronto Para Começar?
            </h2>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Junte-se a mais de 150.000 estudantes que já estão dominando algoritmos
              com o AlgoMaster. Baixe agora gratuitamente e comece sua jornada!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                size="lg"
                onClick={handleDownloadAPK}
                variant="secondary"
                className="gap-3 h-16 px-10 text-lg shadow-xl hover:shadow-2xl transition-all group bg-white hover:bg-gray-100 text-gray-900"
              >
                <Download className="h-6 w-6 group-hover:animate-bounce" />
                <div className="flex flex-col items-start">
                  <span className="text-xs font-normal text-gray-600">Download Grátis</span>
                  <span className="font-bold">Android APK</span>
                </div>
              </Button>

              <Link to="/dispositivos">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 h-16 px-10 text-lg bg-transparent border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground"
                >
                  <Smartphone className="h-5 w-5" />
                  Testar em Dispositivos
                </Button>
              </Link>

              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 h-16 px-10 text-lg bg-transparent border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground"
                >
                  <Brain className="h-5 w-5" />
                  Plataforma Web
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-current" />
                <span>4.9/5.0 avaliação</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                <span>150k+ downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span>100% seguro</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }

        /* Custom scrollbar for phone mockup */
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: hsl(var(--primary) / 0.2);
          border-radius: 2px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--primary) / 0.3);
        }

        /* Smooth scroll behavior */
        .scrollbar-thin {
          scroll-behavior: smooth;
        }

        /* Prevent text selection in interactive elements */
        .phone-mockup button,
        .phone-mockup .cursor-pointer {
          -webkit-user-select: none;
          -moz-user-select: none;
          user-select: none;
        }
      `}</style>
    </div>
  );
};

export default AppMobile;
