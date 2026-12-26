import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Brain,
  Target,
  Users,
  TrendingUp,
  Award,
  BookOpen,
  Lightbulb,
  Shield,
  Rocket,
  Heart,
  Code2,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Globe,
  Zap,
  Trophy,
  Star,
  Quote,
  Calendar,
  Building2,
  Briefcase,
  Code,
  Database,
  Server,
  Layers,
  GitBranch,
  Cloud
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  const [animatedStats, setAnimatedStats] = useState({ students: 0, courses: 0, approval: 0, exercises: 0 });

  useEffect(() => {
    document.title = "Sobre — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "AlgoMaster: missão de ensinar algoritmos e complexidade com cursos estruturados, exercícios interativos e suporte para professores.");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);

    // Animate stats
    const targets = { students: 10000, courses: 200, approval: 95, exercises: 500 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      students: targets.students / steps,
      courses: targets.courses / steps,
      approval: targets.approval / steps,
      exercises: targets.exercises / steps,
    };

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setAnimatedStats({
          students: Math.floor(increment.students * currentStep),
          courses: Math.floor(increment.courses * currentStep),
          approval: Math.floor(increment.approval * currentStep),
          exercises: Math.floor(increment.exercises * currentStep),
        });
      } else {
        clearInterval(interval);
        setAnimatedStats(targets);
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Alunos Ativos", value: `${animatedStats.students.toLocaleString()}+`, icon: Users },
    { label: "Aulas Disponíveis", value: `${animatedStats.courses}+`, icon: BookOpen },
    { label: "Taxa de Aprovação", value: `${animatedStats.approval}%`, icon: Award },
    { label: "Exercícios Práticos", value: `${animatedStats.exercises}+`, icon: Code2 }
  ];

  const values = [
    {
      icon: Heart,
      title: "Paixão por Educação",
      description: "Acreditamos que educação de qualidade transforma vidas e abre portas para o futuro."
    },
    {
      icon: Shield,
      title: "Compromisso com Qualidade",
      description: "Conteúdo revisado por especialistas e atualizado constantemente com as melhores práticas."
    },
    {
      icon: Lightbulb,
      title: "Inovação Constante",
      description: "Utilizamos as mais modernas tecnologias e metodologias de ensino para garantir o melhor aprendizado."
    },
    {
      icon: Users,
      title: "Comunidade Colaborativa",
      description: "Fomentamos um ambiente onde alunos e professores crescem juntos através da colaboração."
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Missão Clara",
      description: "Tornar o aprendizado de algoritmos e estruturas de dados acessível, prático e eficiente para todos."
    },
    {
      icon: Rocket,
      title: "Visão de Futuro",
      description: "Ser a plataforma referência em educação de algoritmos e complexidade computacional no Brasil."
    },
    {
      icon: GraduationCap,
      title: "Metodologia Comprovada",
      description: "Abordagem prática com teoria sólida, exercícios progressivos e acompanhamento em tempo real."
    }
  ];

  const benefits = [
    "Conteúdo estruturado do básico ao avançado",
    "Exercícios práticos com feedback imediato",
    "Dashboards interativos de progresso",
    "Suporte técnico especializado",
    "Certificados de conclusão",
    "Preparação para entrevistas técnicas",
    "Atualizações constantes de conteúdo",
    "Comunidade ativa de estudantes"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Sobre Nós</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Transformando o Ensino de Algoritmos
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            O AlgoMaster nasceu com a missão de democratizar o acesso ao conhecimento em algoritmos e estruturas de dados,
            unindo teoria sólida, prática intensiva e acompanhamento personalizado.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardContent className="pt-6">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa História</h2>
            <p className="text-muted-foreground text-lg">Como tudo começou</p>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              O <strong className="text-foreground">AlgoMaster</strong> surgiu da experiência de professores e desenvolvedores que
              enfrentaram as dificuldades do ensino e aprendizado de algoritmos. Percebemos que faltava uma plataforma que
              unisse <strong className="text-foreground">teoria consistente</strong>, <strong className="text-foreground">prática
              intensiva</strong> e <strong className="text-foreground">acompanhamento personalizado</strong>.
            </p>
            <p>
              Criamos um ambiente onde <strong className="text-foreground">estudantes</strong> podem aprender no seu próprio ritmo,
              com exercícios progressivos e feedback imediato. Para <strong className="text-foreground">professores</strong>,
              oferecemos ferramentas completas de gestão, permitindo foco no que realmente importa: ensinar.
            </p>
            <p>
              Hoje, nossa plataforma atende milhares de alunos e centenas de professores, com conteúdo que vai desde
              <strong className="text-foreground"> Big O Notation</strong> até <strong className="text-foreground">algoritmos
              avançados de grafos</strong> e <strong className="text-foreground">programação dinâmica</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Valores</h2>
          <p className="text-muted-foreground text-lg">O que nos move todos os dias</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <Card key={index} className="border-accent/20 hover:border-accent/40 transition-all hover:shadow-lg">
              <CardHeader className="text-center">
                <value.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">{value.title}</CardTitle>
                <CardDescription className="text-sm">
                  {value.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* What We Offer */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O Que Oferecemos</h2>
            <p className="text-muted-foreground text-lg">Recursos completos para seu aprendizado</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-base">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Students & Teachers */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="border-primary/20">
            <CardHeader>
              <GraduationCap className="h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-2xl">Para Estudantes</CardTitle>
              <CardDescription className="text-base">
                Aprenda algoritmos de forma estruturada e eficiente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Trilha de Aprendizado Personalizada</h4>
                  <p className="text-sm text-muted-foreground">
                    Conteúdo organizado por níveis, do básico ao avançado, respeitando sua evolução
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Code2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Exercícios Práticos</h4>
                  <p className="text-sm text-muted-foreground">
                    Mais de 500 exercícios com diferentes níveis de dificuldade e feedback instantâneo
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Acompanhamento em Tempo Real</h4>
                  <p className="text-sm text-muted-foreground">
                    Dashboards detalhados mostram seu progresso, pontos fortes e áreas a melhorar
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardHeader>
              <Users className="h-12 w-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Para Professores</CardTitle>
              <CardDescription className="text-base">
                Gerencie suas turmas com eficiência e facilidade
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Users className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Gestão Completa de Turmas</h4>
                  <p className="text-sm text-muted-foreground">
                    Gerencie matrículas, aulas, exercícios e avaliações em uma única plataforma
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <TrendingUp className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Relatórios Detalhados</h4>
                  <p className="text-sm text-muted-foreground">
                    Acompanhe o desempenho individual e coletivo com métricas precisas e visualizações
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Avaliações Automáticas</h4>
                  <p className="text-sm text-muted-foreground">
                    Sistema integrado que corrige exercícios automaticamente, economizando seu tempo
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <Brain className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Faça Parte da Nossa Comunidade
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Junte-se a milhares de estudantes e professores que já estão transformando
              suas carreiras com o AlgoMaster
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button size="lg" variant="secondary" className="gap-2">
                  Começar Agora
                </Button>
              </Link>
              <Link to="/contato">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Entre em Contato
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default About;
