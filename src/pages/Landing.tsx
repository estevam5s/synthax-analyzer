import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, TrendingUp, Users, Award, BookOpen, Sparkles, ChevronRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AlgoMaster</span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <Link to="/dashboard">
                  <Button>Ir para Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link to="/auth">
                    <Button variant="outline">Entrar</Button>
                  </Link>
                  <Link to="/auth">
                    <Button>Começar Grátis</Button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Plataforma Educacional de Algoritmos</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Domine Algoritmos e Complexidade Computacional
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Aprenda desde Big O Notation até algoritmos avançados de grafos. Pratique com exercícios reais e acompanhe seu progresso em tempo real.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="gap-2">
                Começar Agora <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Ver Conteúdo
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que AlgoMaster?</h2>
          <p className="text-muted-foreground text-lg">Tudo que você precisa para dominar algoritmos</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader>
              <Code className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Conteúdo Completo</CardTitle>
              <CardDescription>
                Desde Big O até programação dinâmica, grafos e complexidade computacional
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-accent/20 hover:border-accent/40 transition-colors">
            <CardHeader>
              <TrendingUp className="h-12 w-12 text-accent mb-4" />
              <CardTitle>Acompanhamento em Tempo Real</CardTitle>
              <CardDescription>
                Veja seu progresso, estatísticas e evolução em dashboards interativos
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader>
              <Users className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Aprenda no Seu Ritmo</CardTitle>
              <CardDescription>
                Assista aulas, faça exercícios e avalie o conteúdo quando quiser
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Topics */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tópicos Abordados</h2>
          <p className="text-muted-foreground text-lg">Currículo completo de algoritmos</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            "Big O Notation",
            "Algoritmos de Ordenação",
            "Algoritmos de Busca",
            "Estruturas de Dados",
            "Recursão e Divisão e Conquista",
            "Programação Dinâmica",
            "Algoritmos em Grafos",
            "Algoritmos Gulosos",
            "Complexidade Computacional"
          ].map((topic) => (
            <div key={topic} className="flex items-center gap-3 bg-background p-4 rounded-lg">
              <Check className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="font-medium">{topic}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Para Alunos</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <BookOpen className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Aulas Estruturadas</h3>
                  <p className="text-muted-foreground">Conteúdo organizado por tópicos e níveis de dificuldade</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Award className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Exercícios Práticos</h3>
                  <p className="text-muted-foreground">Resolva problemas reais e receba feedback imediato</p>
                </div>
              </div>
              <div className="flex gap-4">
                <TrendingUp className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Acompanhe Seu Progresso</h3>
                  <p className="text-muted-foreground">Dashboards detalhados com suas métricas de aprendizado</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Para Professores</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Gestão Completa</h3>
                  <p className="text-muted-foreground">Gerencie aulas, exercícios e matrículas em um só lugar</p>
                </div>
              </div>
              <div className="flex gap-4">
                <TrendingUp className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Relatórios Detalhados</h3>
                  <p className="text-muted-foreground">Acompanhe o desempenho e engajamento dos alunos</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Avaliações Automáticas</h3>
                  <p className="text-muted-foreground">Sistema integrado de avaliação e feedback</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto para Começar sua Jornada?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Junte-se a milhares de estudantes que já estão dominando algoritmos e complexidade computacional
            </p>
            <Link to="/auth">
              <Button size="lg" variant="secondary" className="gap-2">
                Criar Conta Grátis <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Brain className="h-5 w-5 text-primary" />
            <span className="font-semibold">AlgoMaster</span>
          </div>
          <p className="text-sm">© 2025 AlgoMaster. Plataforma educacional de algoritmos.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
