import { Link } from "react-router-dom";
import { Brain, Mail, Github, Twitter, Linkedin, Facebook, Instagram, Heart, ArrowRight, Sparkles, Code, Trophy, Users, Star, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const Footer = () => {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Inscrição realizada com sucesso! 🎉");
      setEmail("");
    }
  };

  const stats = [
    { icon: Users, label: "Estudantes", value: "50k+", color: "from-blue-500 to-cyan-500" },
    { icon: Trophy, label: "Certificados", value: "12k+", color: "from-yellow-500 to-orange-500" },
    { icon: Code, label: "Exercícios", value: "500+", color: "from-green-500 to-emerald-500" },
    { icon: Star, label: "Avaliação", value: "4.9★", color: "from-purple-500 to-pink-500" },
  ];

  const footerLinks = {
    platform: {
      title: "Plataforma",
      links: [
        { label: "Visualizador", to: "/visualizador", badge: "Novo" },
        { label: "Laboratórios", to: "/laboratorios" },
        { label: "Materiais", to: "/materiais" },
        { label: "Exercícios", to: "/exercicios" },
        { label: "Desafios", to: "/desafios", badge: "Popular" },
        { label: "Certificações", to: "/certificacoes" },
      ]
    },
    learning: {
      title: "Aprendizado",
      links: [
        { label: "Trilhas", to: "/trilhas" },
        { label: "Tutoriais", to: "/tutoriais" },
        { label: "Big O Notation", to: "/big-o" },
        { label: "Aulas", to: "/aulas" },
        { label: "Fórum", to: "/forum" },
        { label: "Eventos", to: "/eventos" },
      ]
    },
    community: {
      title: "Comunidade",
      links: [
        { label: "Projetos", to: "/projetos" },
        { label: "Blog", to: "/blog" },
        { label: "Sobre Nós", to: "/sobre" },
        { label: "Contato", to: "/contato" },
        { label: "Carreiras", to: "/carreiras" },
        { label: "Preços", to: "/price" },
      ]
    },
    resources: {
      title: "Recursos",
      links: [
        { label: "Documentação", to: "/docs" },
        { label: "Suporte", to: "/suporte" },
        { label: "FAQ", to: "/faq" },
        { label: "Status", to: "/status" },
        { label: "App Mobile", to: "/app-mobile" },
        { label: "VS Code", to: "/extensao-vscode" },
      ]
    }
  };

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-muted/50" />
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      {/* Top Decorative Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative container mx-auto px-4 py-16">
        {/* Stats Section */}
        <div className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-background/50 backdrop-blur-sm p-6 text-center hover:border-primary/30 transition-all hover:scale-105 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <stat.icon className={`h-8 w-8 mx-auto mb-3 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} />
                <div className="text-2xl font-bold mb-1 relative z-10">{stat.value}</div>
                <div className="text-sm text-muted-foreground relative z-10">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-16 pb-12 border-b border-primary/10">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm p-8 md:p-12">
              {/* Glow effect */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl" />

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Newsletter Exclusiva</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Fique por dentro das novidades
                </h3>

                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
                  Receba conteúdo exclusivo, dicas de algoritmos, novos cursos e materiais gratuitos toda semana.
                </p>

                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-12 bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary text-base"
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-12 gap-2 group px-8 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                    <span>Inscrever-se</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground mt-4">
                  Sem spam. Cancele a qualquer momento. 🔒
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <Link to="/home" className="inline-flex items-center gap-3 group">
                <div className="relative p-2.5 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-all group-hover:scale-105">
                  <Brain className="h-8 w-8 text-primary" />
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  AlgoMaster
                </span>
              </Link>

              <p className="text-muted-foreground leading-relaxed">
                Plataforma educacional dedicada a formar profissionais que dominam algoritmos e estruturas de dados.
                <span className="block mt-2 font-medium text-foreground/80">
                  Aprenda, pratique e evolua com conteúdo de qualidade.
                </span>
              </p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                Em Crescimento
              </Badge>
              <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Zap className="h-3 w-3 mr-1" />
                Atualizado 2024
              </Badge>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <span>Conecte-se conosco</span>
                <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent" />
              </h4>
              <div className="flex items-center gap-2">
                {[
                  { icon: Mail, href: "mailto:contato@algomaster.com", label: "Email" },
                  { icon: Github, href: "https://github.com/estevam5s", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group relative p-2.5 rounded-xl bg-background/50 backdrop-blur-sm border border-primary/10 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all hover:scale-110"
                  >
                    <social.icon className="h-4 w-4" />
                    <div className="absolute inset-0 bg-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {Object.values(footerLinks).map((section, index) => (
            <div key={index}>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2 text-foreground">
                <span>{section.title}</span>
                <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent" />
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.to}
                      className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link.label}
                      </span>
                      {link.badge && (
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                          {link.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
              <span className="font-medium">© {year} AlgoMaster. Todos os direitos reservados.</span>
              <div className="flex items-center gap-4">
                <Link to="/termos" className="hover:text-primary transition-colors hover:underline underline-offset-4">
                  Termos de Uso
                </Link>
                <span className="text-primary/30">•</span>
                <Link to="/privacidade" className="hover:text-primary transition-colors hover:underline underline-offset-4">
                  Privacidade
                </Link>
                <span className="text-primary/30">•</span>
                <Link to="/cookies" className="hover:text-primary transition-colors hover:underline underline-offset-4">
                  Cookies
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Feito com</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" />
              <span className="font-medium bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                para educação de qualidade
              </span>
            </div>
          </div>
        </div>

        {/* Extra Info */}
        <div className="mt-8 pt-6 border-t border-primary/5 text-center">
          <p className="text-xs text-muted-foreground">
            🚀 Servidor disponível em <strong className="text-foreground/70">99.9%</strong> do tempo •
            📚 <strong className="text-foreground/70">50.000+</strong> estudantes ativos •
            ⭐ Avaliação média de <strong className="text-foreground/70">4.9/5.0</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
