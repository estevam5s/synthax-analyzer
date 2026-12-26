import {
  Home,
  Info,
  DollarSign,
  Brain,
  Code2,
  Puzzle,
  Smartphone,
  Monitor,
  BookOpen,
  Users,
  Mail,
  LogIn,
  GraduationCap,
  FlaskConical,
  FileText,
  Trophy,
  MessageSquare,
  Calendar,
  FolderGit2,
  BookMarked,
  BarChart3,
  HelpCircle,
  Briefcase,
  FileQuestion,
  Activity,
  Shield,
  Cookie,
  Lock,
  Lightbulb,
  Zap,
  Target,
  ChevronRight
} from "lucide-react";

export interface SubRoute {
  label: string;
  href: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  isNew?: boolean;
}

export interface NavRoute {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  subRoutes?: SubRoute[];
  isMegaMenu?: boolean;
  columns?: number;
}

export const mainNavigation: NavRoute[] = [
  {
    label: "Home",
    href: "/home",
    icon: Home,
  },
  {
    label: "Sobre",
    href: "/sobre",
    icon: Info,
  },
  {
    label: "Recursos",
    icon: Zap,
    isMegaMenu: true,
    columns: 2,
    subRoutes: [
      {
        label: "Big O Notation",
        href: "/big-o",
        description: "Aprenda análise de complexidade algorítmica",
        icon: BarChart3,
      },
      {
        label: "Analisador de Complexidade",
        href: "/complexity",
        description: "Analise a complexidade do seu código",
        icon: Brain,
        badge: "Popular",
      },
      {
        label: "Extensão VS Code",
        href: "/extensao-vscode",
        description: "Extensão para análise de código no VS Code",
        icon: Code2,
      },
      {
        label: "App Mobile",
        href: "/app-mobile",
        description: "Aprenda algoritmos no seu celular",
        icon: Smartphone,
        isNew: true,
      },
      {
        label: "Testador de Dispositivos",
        href: "/dispositivos",
        description: "Teste a compatibilidade em diferentes dispositivos",
        icon: Monitor,
      },
      {
        label: "Visualizador de Algoritmos",
        href: "/visualizador",
        description: "Visualize algoritmos em tempo real",
        icon: Puzzle,
        isNew: true,
      },
    ],
  },
  {
    label: "Aprendizado",
    icon: GraduationCap,
    isMegaMenu: true,
    columns: 2,
    subRoutes: [
      {
        label: "Cursos",
        href: "/aulas",
        description: "Cursos completos de algoritmos e estruturas de dados",
        icon: BookOpen,
        badge: "Novo",
      },
      {
        label: "Laboratórios Práticos",
        href: "/laboratorios",
        description: "Pratique com exercícios interativos",
        icon: FlaskConical,
      },
      {
        label: "Materiais de Estudo",
        href: "/materiais",
        description: "PDFs, slides e material complementar",
        icon: FileText,
      },
      {
        label: "Exercícios",
        href: "/exercicios",
        description: "Resolva problemas e teste seus conhecimentos",
        icon: Target,
      },
      {
        label: "Desafios",
        href: "/desafios",
        description: "Desafios semanais e competições",
        icon: Trophy,
        badge: "Semanal",
      },
      {
        label: "Certificações",
        href: "/certificacoes",
        description: "Obtenha certificados de conclusão",
        icon: GraduationCap,
      },
      {
        label: "Trilhas de Aprendizado",
        href: "/trilhas",
        description: "Caminhos estruturados de aprendizado",
        icon: ChevronRight,
        isNew: true,
      },
      {
        label: "Tutoriais",
        href: "/tutoriais",
        description: "Guias passo a passo de implementação",
        icon: Lightbulb,
      },
    ],
  },
  {
    label: "Comunidade",
    href: "/blog",
    icon: Users,
    isMegaMenu: true,
    columns: 2,
    subRoutes: [
      {
        label: "Blog",
        href: "/blog",
        description: "Artigos, tutoriais e novidades",
        icon: BookMarked,
      },
      {
        label: "Fórum",
        href: "/forum",
        description: "Tire dúvidas e compartilhe conhecimento",
        icon: MessageSquare,
        badge: "Ativo",
      },
      {
        label: "Eventos",
        href: "/eventos",
        description: "Workshops, webinars e conferências",
        icon: Calendar,
      },
      {
        label: "Projetos da Comunidade",
        href: "/projetos",
        description: "Colabore em projetos open source",
        icon: FolderGit2,
      },
    ],
  },
  {
    label: "Planos",
    href: "/price",
    icon: DollarSign,
  },
  {
    label: "Contato",
    href: "/contato",
    icon: Mail,
  },
];

export const footerNavigation = {
  empresa: {
    title: "Empresa",
    links: [
      { label: "Sobre Nós", href: "/sobre" },
      { label: "Carreiras", href: "/carreiras" },
      { label: "Status do Sistema", href: "/status" },
      { label: "Blog", href: "/blog" },
    ],
  },
  recursos: {
    title: "Recursos",
    links: [
      { label: "Documentação", href: "/docs" },
      { label: "Suporte", href: "/suporte" },
      { label: "FAQ", href: "/faq" },
      { label: "API", href: "/api" },
      { label: "Integrações", href: "/integracoes" },
    ],
  },
  aprendizado: {
    title: "Aprendizado",
    links: [
      { label: "Cursos", href: "/aulas" },
      { label: "Laboratórios", href: "/laboratorios" },
      { label: "Tutoriais", href: "/tutoriais" },
      { label: "Certificações", href: "/certificacoes" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Termos de Uso", href: "/termos" },
      { label: "Política de Privacidade", href: "/privacidade" },
      { label: "Política de Cookies", href: "/cookies" },
    ],
  },
};

export const mobileNavigation: NavRoute[] = [
  {
    label: "Home",
    href: "/home",
    icon: Home,
  },
  {
    label: "Sobre",
    href: "/sobre",
    icon: Info,
  },
  {
    label: "Recursos",
    icon: Zap,
    subRoutes: [
      { label: "Big O Notation", href: "/big-o", icon: BarChart3 },
      { label: "Analisador", href: "/complexity", icon: Brain },
      { label: "Extensão VS Code", href: "/extensao-vscode", icon: Code2 },
      { label: "App Mobile", href: "/app-mobile", icon: Smartphone },
      { label: "Dispositivos", href: "/dispositivos", icon: Monitor },
      { label: "Visualizador", href: "/visualizador", icon: Puzzle },
    ],
  },
  {
    label: "Aprendizado",
    icon: GraduationCap,
    subRoutes: [
      { label: "Cursos", href: "/aulas", icon: BookOpen },
      { label: "Laboratórios", href: "/laboratorios", icon: FlaskConical },
      { label: "Materiais", href: "/materiais", icon: FileText },
      { label: "Exercícios", href: "/exercicios", icon: Target },
      { label: "Desafios", href: "/desafios", icon: Trophy },
      { label: "Certificações", href: "/certificacoes", icon: GraduationCap },
      { label: "Trilhas", href: "/trilhas", icon: ChevronRight },
      { label: "Tutoriais", href: "/tutoriais", icon: Lightbulb },
    ],
  },
  {
    label: "Comunidade",
    href: "/blog",
    icon: Users,
    subRoutes: [
      { label: "Blog", href: "/blog", icon: BookMarked },
      { label: "Fórum", href: "/forum", icon: MessageSquare },
      { label: "Eventos", href: "/eventos", icon: Calendar },
      { label: "Projetos", href: "/projetos", icon: FolderGit2 },
    ],
  },
  {
    label: "Planos",
    href: "/price",
    icon: DollarSign,
  },
  {
    label: "Contato",
    href: "/contato",
    icon: Mail,
  },
];
