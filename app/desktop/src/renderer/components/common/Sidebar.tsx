import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  GitBranch,
  Gauge,
  Sparkles,
  LogOut,
  User,
  BookOpen,
  Target,
  Library as LibraryIcon,
} from 'lucide-react';
import { useAuthStore } from '../../services/authStore';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
  },
  {
    title: 'Análise de Complexidade',
    icon: Code2,
    path: '/complexity',
  },
  {
    title: 'Grafos e Árvores',
    icon: GitBranch,
    path: '/graphs',
  },
  {
    title: 'Performance',
    icon: Gauge,
    path: '/performance',
  },
  {
    title: 'Otimizador',
    icon: Sparkles,
    path: '/optimizer',
  },
  {
    title: 'Tutoriais',
    icon: BookOpen,
    path: '/tutorials',
  },
  {
    title: 'Exercícios',
    icon: Target,
    path: '/exercises',
  },
  {
    title: 'Biblioteca',
    icon: LibraryIcon,
    path: '/library',
  },
];

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg">SynthaX</h1>
            <p className="text-xs text-gray-400">Analyzer</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Sair</span>
        </button>
      </div>
    </div>
  );
}
