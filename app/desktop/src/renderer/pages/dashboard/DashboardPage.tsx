import { useEffect, useState } from 'react';
import Layout from '../../components/common/Layout';
import {
  Activity,
  Cpu,
  HardDrive,
  Monitor,
  Zap,
  TrendingUp,
  Code2,
  GitBranch,
  Target,
  BookOpen,
  Trophy,
  Clock,
  ChevronRight,
  Sparkles,
  Gauge,
  Award,
  BarChart3,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../services/authStore';

interface SystemInfo {
  cpu: {
    manufacturer: string;
    brand: string;
    speed: number;
    cores: number;
    physicalCores: number;
  };
  memory: {
    total: number;
    free: number;
    used: number;
  };
  os: {
    platform: string;
    distro: string;
    release: string;
    arch: string;
    hostname: string;
  };
}

export default function DashboardPage() {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    loadSystemInfo();
  }, []);

  const loadSystemInfo = async () => {
    if (window.electronAPI) {
      const info = await window.electronAPI.getSystemInfo();
      setSystemInfo(info);
    }
  };

  const formatBytes = (bytes: number) => {
    const gb = bytes / (1024 ** 3);
    return `${gb.toFixed(2)} GB`;
  };

  const memoryUsagePercent = systemInfo
    ? ((systemInfo.memory.used / systemInfo.memory.total) * 100).toFixed(1)
    : 0;

  const features = [
    {
      title: 'Análise de Complexidade',
      description: 'Analise Big-O do seu código em tempo real',
      icon: Code2,
      color: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-100 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      path: '/complexity',
      badge: '14 Notações',
    },
    {
      title: 'Grafos e Árvores',
      description: 'Visualize e analise estruturas de dados complexas',
      icon: GitBranch,
      color: 'from-green-500 to-green-600',
      iconBg: 'bg-green-100 dark:bg-green-900/20',
      iconColor: 'text-green-600 dark:text-green-400',
      path: '/graphs',
      badge: 'DFS & BFS',
    },
    {
      title: 'Medidor de Performance',
      description: 'Meça tempo de execução e uso de memória',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/20',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      path: '/performance',
      badge: 'Tempo Real',
    },
    {
      title: 'Otimizador de Código',
      description: 'Receba sugestões inteligentes de melhorias',
      icon: Sparkles,
      color: 'from-purple-500 to-purple-600',
      iconBg: 'bg-purple-100 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      path: '/optimizer',
      badge: 'IA',
    },
    {
      title: 'Tutoriais',
      description: 'Aprenda algoritmos com tutoriais interativos',
      icon: BookOpen,
      color: 'from-indigo-500 to-indigo-600',
      iconBg: 'bg-indigo-100 dark:bg-indigo-900/20',
      iconColor: 'text-indigo-600 dark:text-indigo-400',
      path: '/tutorials',
      badge: '12 Tutoriais',
    },
    {
      title: 'Exercícios Práticos',
      description: 'Pratique com exercícios e testes automáticos',
      icon: Target,
      color: 'from-pink-500 to-pink-600',
      iconBg: 'bg-pink-100 dark:bg-pink-900/20',
      iconColor: 'text-pink-600 dark:text-pink-400',
      path: '/exercises',
      badge: '6 Exercícios',
    },
  ];

  const stats = [
    {
      label: 'Ferramentas',
      value: '9',
      icon: BarChart3,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Tutoriais',
      value: '12',
      icon: BookOpen,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Exercícios',
      value: '6',
      icon: Target,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      label: 'Algoritmos',
      value: '8',
      icon: Code2,
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-50 dark:bg-orange-900/20',
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
            <Code2 className="w-64 h-64" />
          </div>
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-2">
              Bem-vindo, {user?.name || 'Usuário'}! 👋
            </h1>
            <p className="text-xl opacity-90 mb-4">
              {user?.role === 'professor'
                ? 'Pronto para ensinar sobre algoritmos?'
                : 'Pronto para aprender sobre algoritmos?'}
            </p>
            <div className="flex items-center gap-2 text-sm opacity-80">
              <Clock className="w-4 h-4" />
              <span>{new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`${stat.bg} rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* System Info Cards */}
        {systemInfo && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Monitor className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Informações do Sistema
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-start justify-between mb-3">
                  <Cpu className="w-10 h-10 opacity-80" />
                  <div className="text-xs bg-white/20 px-2 py-1 rounded">CPU</div>
                </div>
                <p className="text-2xl font-bold mb-1">
                  {systemInfo.cpu.cores} Cores
                </p>
                <p className="text-sm opacity-90 mb-1">
                  {systemInfo.cpu.physicalCores} Físicos
                </p>
                <p className="text-xs opacity-75 truncate">
                  {systemInfo.cpu.brand}
                </p>
                <div className="mt-3 pt-3 border-t border-white/20">
                  <p className="text-xs opacity-75">Velocidade</p>
                  <p className="text-sm font-medium">{systemInfo.cpu.speed} GHz</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-start justify-between mb-3">
                  <HardDrive className="w-10 h-10 opacity-80" />
                  <div className="text-xs bg-white/20 px-2 py-1 rounded">RAM</div>
                </div>
                <p className="text-2xl font-bold mb-1">
                  {formatBytes(systemInfo.memory.total)}
                </p>
                <p className="text-sm opacity-90 mb-1">
                  {formatBytes(systemInfo.memory.used)} usado
                </p>
                <p className="text-xs opacity-75">
                  {formatBytes(systemInfo.memory.free)} livre
                </p>
                <div className="mt-3">
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className="bg-white rounded-full h-2 transition-all"
                      style={{ width: `${memoryUsagePercent}%` }}
                    />
                  </div>
                  <p className="text-xs opacity-75 mt-1">{memoryUsagePercent}% em uso</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-start justify-between mb-3">
                  <Monitor className="w-10 h-10 opacity-80" />
                  <div className="text-xs bg-white/20 px-2 py-1 rounded">OS</div>
                </div>
                <p className="text-2xl font-bold mb-1 capitalize">
                  {systemInfo.os.platform}
                </p>
                <p className="text-sm opacity-90 mb-1 truncate">
                  {systemInfo.os.distro}
                </p>
                <p className="text-xs opacity-75">
                  {systemInfo.os.release}
                </p>
                <div className="mt-3 pt-3 border-t border-white/20">
                  <p className="text-xs opacity-75">Arquitetura</p>
                  <p className="text-sm font-medium">{systemInfo.os.arch}</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-start justify-between mb-3">
                  <Activity className="w-10 h-10 opacity-80" />
                  <div className="text-xs bg-white/20 px-2 py-1 rounded">Info</div>
                </div>
                <p className="text-2xl font-bold mb-1">
                  Desktop
                </p>
                <p className="text-sm opacity-90 mb-1">
                  Electron App
                </p>
                <p className="text-xs opacity-75 truncate">
                  {systemInfo.os.hostname}
                </p>
                <div className="mt-3 pt-3 border-t border-white/20">
                  <p className="text-xs opacity-75">Versão</p>
                  <p className="text-sm font-medium">v1.1.0</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Ferramentas de Análise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <button
                  key={feature.title}
                  onClick={() => navigate(feature.path)}
                  className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-14 h-14 ${feature.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                      </div>
                      <span className="text-xs px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
                        {feature.badge}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {feature.description}
                    </p>

                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium text-sm">
                      <span>Acessar</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Start */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Trophy className="w-7 h-7" />
                Comece Agora!
              </h2>
              <p className="opacity-90">
                Escolha uma ferramenta acima e comece a analisar seus algoritmos
              </p>
            </div>
            <button
              onClick={() => navigate('/tutorials')}
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition flex items-center gap-2 shadow-lg"
            >
              <BookOpen className="w-5 h-5" />
              Ver Tutoriais
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <Award className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">14</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Notações Big-O</p>
            </div>
            <div>
              <Code2 className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">4+</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Linguagens Suportadas</p>
            </div>
            <div>
              <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">100%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Análise em Tempo Real</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
