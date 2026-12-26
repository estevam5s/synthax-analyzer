import { useState } from "react";
import { Award, FileCheck, Trophy, Star, CheckCircle2, Lock, TrendingUp, Target, Zap, Crown, Medal, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export default function Certifications() {
  const stats = [
    { icon: FileCheck, label: "Certificados", value: "25+", color: "text-blue-500" },
    { icon: Award, label: "Conquistados", value: "8", color: "text-green-500" },
    { icon: Trophy, label: "Em Progresso", value: "3", color: "text-yellow-500" },
    { icon: Star, label: "Nível", value: "Expert", color: "text-purple-500" },
  ];

  const certifications = [
    {
      id: 1,
      title: "Fundamentos de Algoritmos",
      description: "Domine os conceitos básicos de algoritmos, análise de complexidade e resolução de problemas.",
      level: "Iniciante",
      progress: 100,
      completed: true,
      modules: 8,
      completedModules: 8,
      points: 500,
      icon: "📚",
      requirements: ["Todos os módulos concluídos", "Nota mínima: 80%", "Projeto final aprovado"],
      skills: ["Arrays", "Strings", "Loops", "Recursão", "Big O"],
      estimatedTime: "40 horas",
      featured: true,
    },
    {
      id: 2,
      title: "Estruturas de Dados Avançadas",
      description: "Aprenda árvores, grafos, heaps e outras estruturas complexas com aplicações práticas.",
      level: "Intermediário",
      progress: 65,
      completed: false,
      modules: 12,
      completedModules: 8,
      points: 750,
      icon: "🌳",
      requirements: ["Certificação de Fundamentos", "10 exercícios práticos", "Projeto de implementação"],
      skills: ["BST", "AVL", "Grafos", "Heaps", "Tries"],
      estimatedTime: "60 horas",
      featured: true,
    },
    {
      id: 3,
      title: "Algoritmos de Otimização",
      description: "Programação dinâmica, algoritmos gulosos e técnicas avançadas de otimização.",
      level: "Avançado",
      progress: 40,
      completed: false,
      modules: 10,
      completedModules: 4,
      points: 1000,
      icon: "⚡",
      requirements: ["Estruturas de Dados Avançadas", "15 problemas resolvidos", "Análise de complexidade"],
      skills: ["DP", "Greedy", "Backtracking", "Branch & Bound"],
      estimatedTime: "80 horas",
      featured: true,
    },
    {
      id: 4,
      title: "Algoritmos de Grafos",
      description: "Domine DFS, BFS, Dijkstra, Floyd-Warshall e algoritmos de fluxo máximo.",
      level: "Intermediário",
      progress: 100,
      completed: true,
      modules: 9,
      completedModules: 9,
      points: 800,
      icon: "🌐",
      requirements: ["Fundamentos completos", "8 projetos de grafos", "Apresentação final"],
      skills: ["DFS", "BFS", "Dijkstra", "Bellman-Ford", "MST"],
      estimatedTime: "50 horas",
      featured: false,
    },
    {
      id: 5,
      title: "Preparação para Entrevistas",
      description: "Prepare-se para entrevistas técnicas em grandes empresas de tecnologia.",
      level: "Todos",
      progress: 25,
      completed: false,
      modules: 15,
      completedModules: 4,
      points: 600,
      icon: "💼",
      requirements: ["200 problemas resolvidos", "Mock interviews", "Sistema design"],
      skills: ["LeetCode", "Comunicação", "System Design", "Behavioral"],
      estimatedTime: "100 horas",
      featured: false,
    },
    {
      id: 6,
      title: "Machine Learning com Algoritmos",
      description: "Implemente algoritmos de ML do zero: regressão, classificação, clustering.",
      level: "Avançado",
      progress: 0,
      completed: false,
      modules: 12,
      completedModules: 0,
      points: 1200,
      icon: "🤖",
      requirements: ["Otimização completa", "3 projetos ML", "Paper review"],
      skills: ["Linear Regression", "KNN", "Decision Trees", "Neural Networks"],
      estimatedTime: "90 horas",
      featured: false,
      locked: true,
    },
    {
      id: 7,
      title: "Algoritmos Competitivos",
      description: "Técnicas avançadas para competições de programação e olimpíadas.",
      level: "Avançado",
      progress: 0,
      completed: false,
      modules: 14,
      completedModules: 0,
      points: 1500,
      icon: "🏆",
      requirements: ["Todas certificações anteriores", "Top 100 ranking", "3 competições"],
      skills: ["Segment Trees", "Fenwick Tree", "FFT", "Geometry"],
      estimatedTime: "120 horas",
      featured: false,
      locked: true,
    },
    {
      id: 8,
      title: "Algoritmos de String Matching",
      description: "KMP, Rabin-Karp, Boyer-Moore e algoritmos de processamento de texto.",
      level: "Intermediário",
      progress: 100,
      completed: true,
      modules: 6,
      completedModules: 6,
      points: 450,
      icon: "📝",
      requirements: ["Fundamentos completos", "5 implementações", "Análise de performance"],
      skills: ["KMP", "Rabin-Karp", "Boyer-Moore", "Aho-Corasick"],
      estimatedTime: "35 horas",
      featured: false,
    },
  ];

  const achievements = [
    { id: 1, name: "Primeira Certificação", icon: "🎖️", unlocked: true, date: "2024-01-15" },
    { id: 2, name: "Mestre em Grafos", icon: "🌐", unlocked: true, date: "2024-02-20" },
    { id: 3, name: "Expert em Strings", icon: "📝", unlocked: true, date: "2024-01-28" },
    { id: 4, name: "Fundamentos Dominados", icon: "📚", unlocked: true, date: "2024-01-10" },
    { id: 5, name: "Dedicação Total", icon: "⚡", unlocked: false, date: null },
    { id: 6, name: "Mestre em DP", icon: "🧩", unlocked: false, date: null },
    { id: 7, name: "Top Performer", icon: "👑", unlocked: false, date: null },
    { id: 8, name: "Lendário", icon: "🌟", unlocked: false, date: null },
  ];

  const learningPath = [
    { step: 1, title: "Fundamentos", completed: true },
    { step: 2, title: "Estruturas Básicas", completed: true },
    { step: 3, title: "Algoritmos Intermediários", completed: true },
    { step: 4, title: "Estruturas Avançadas", current: true, completed: false },
    { step: 5, title: "Otimização", completed: false },
    { step: 6, title: "Algoritmos Avançados", completed: false },
    { step: 7, title: "Especialização", completed: false },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Intermediário": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Avançado": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Todos": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <FileCheck className="h-3 w-3 mr-2 inline" />
              Sistema de Certificações Profissionais
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Certificações e Conquistas
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Complete trilhas de aprendizado, ganhe certificados reconhecidos e desbloqueie conquistas especiais.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mb-8 border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Sua Trilha de Aprendizado
              </CardTitle>
              <CardDescription>Progresso na jornada para se tornar um expert</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-muted"></div>
                <div className="space-y-6">
                  {learningPath.map((step) => (
                    <div key={step.step} className="relative flex items-center gap-4">
                      <div className={`z-10 h-12 w-12 rounded-full flex items-center justify-center font-bold ${
                        step.completed
                          ? 'bg-gradient-to-br from-green-500 to-green-600 text-white'
                          : step.current
                          ? 'bg-gradient-to-br from-primary to-purple-500 text-white animate-pulse'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {step.completed ? <CheckCircle2 className="h-6 w-6" /> : step.step}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${step.current ? 'text-primary' : ''}`}>
                          {step.title}
                        </h3>
                        {step.current && (
                          <Badge variant="outline" className="mt-1 border-primary text-primary">
                            Em Progresso
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="certifications" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
              <TabsTrigger value="certifications">Certificações</TabsTrigger>
              <TabsTrigger value="achievements">Conquistas</TabsTrigger>
              <TabsTrigger value="completed">Concluídos</TabsTrigger>
            </TabsList>

            <TabsContent value="certifications" className="space-y-6">
              <div className="grid gap-6">
                {certifications.map((cert) => (
                  <Card
                    key={cert.id}
                    className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                      cert.featured && !cert.locked ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-transparent' : ''
                    } ${cert.locked ? 'opacity-60' : ''}`}
                  >
                    <CardHeader>
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-shrink-0">
                          <div className={`h-20 w-20 rounded-xl flex items-center justify-center text-5xl shadow-lg ${
                            cert.locked
                              ? 'bg-muted'
                              : cert.completed
                              ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 group-hover:scale-110 transition-transform'
                              : 'bg-gradient-to-br from-primary/20 to-purple-500/20 group-hover:scale-110 transition-transform'
                          }`}>
                            {cert.locked ? <Lock className="h-10 w-10 text-muted-foreground" /> : cert.icon}
                          </div>
                        </div>

                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                {cert.featured && !cert.locked && (
                                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                    <Star className="h-3 w-3 mr-1" />
                                    Destaque
                                  </Badge>
                                )}
                                <Badge className={`${getLevelColor(cert.level)} border`}>
                                  {cert.level}
                                </Badge>
                                {cert.completed && (
                                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                    Concluído
                                  </Badge>
                                )}
                                {cert.locked && (
                                  <Badge variant="outline" className="border-orange-500/50">
                                    <Lock className="h-3 w-3 mr-1" />
                                    Bloqueado
                                  </Badge>
                                )}
                              </div>
                              <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                                {cert.title}
                              </CardTitle>
                              <CardDescription className="text-sm leading-relaxed">
                                {cert.description}
                              </CardDescription>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {cert.skills.map((skill, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          {!cert.locked && (
                            <div className="space-y-2 pt-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Progresso</span>
                                <span className="font-semibold">
                                  {cert.completedModules}/{cert.modules} módulos • {cert.progress}%
                                </span>
                              </div>
                              <Progress value={cert.progress} className="h-2" />
                            </div>
                          )}

                          <div className="pt-3 border-t">
                            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                              <Shield className="h-4 w-4 text-primary" />
                              Requisitos
                            </h4>
                            <ul className="space-y-1">
                              {cert.requirements.map((req, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0 text-green-500" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground pt-3 border-t">
                            <div className="flex items-center gap-2">
                              <Trophy className="h-4 w-4 text-yellow-500" />
                              <span>{cert.points} pontos</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-blue-500" />
                              <span>{cert.estimatedTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <Button
                        className="w-full gap-2"
                        onClick={() => {
                          if (cert.locked) {
                            toast.error("Esta certificação está bloqueada. Complete as anteriores!");
                          } else if (cert.completed) {
                            toast.info("Visualizando certificado...");
                          } else {
                            toast.success(`Continuando: ${cert.title}`);
                          }
                        }}
                        disabled={cert.locked}
                        variant={cert.completed ? "outline" : "default"}
                      >
                          {cert.locked ? (
                          <>
                            <Lock className="h-4 w-4" />
                            Bloqueado
                          </>
                        ) : cert.completed ? (
                          <>
                            <FileCheck className="h-4 w-4" />
                            Ver Certificado
                          </>
                        ) : (
                          <>
                            <Zap className="h-4 w-4" />
                            Continuar Trilha
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {achievements.map((achievement) => (
                  <Card
                    key={achievement.id}
                    className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                      achievement.unlocked ? 'border-primary/50' : 'opacity-60 grayscale'
                    }`}
                  >
                    <CardContent className="p-6 text-center space-y-3">
                      <div className={`h-20 w-20 mx-auto rounded-full flex items-center justify-center text-4xl ${
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-primary/20 to-purple-500/20 shadow-lg group-hover:scale-110 transition-transform'
                          : 'bg-muted'
                      }`}>
                        {achievement.unlocked ? achievement.icon : "🔒"}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{achievement.name}</h3>
                        {achievement.unlocked && achievement.date && (
                          <p className="text-xs text-muted-foreground">
                            {new Date(achievement.date).toLocaleDateString('pt-BR')}
                          </p>
                        )}
                        {!achievement.unlocked && (
                          <Badge variant="outline" className="text-xs mt-1">
                            Bloqueado
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {certifications.filter(cert => cert.completed).map((cert) => (
                  <Card
                    key={cert.id}
                    className="border-green-500/50 bg-green-500/5 hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{cert.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                              Concluído
                            </Badge>
                          </div>
                          <CardTitle className="text-lg">{cert.title}</CardTitle>
                          <CardDescription className="mt-2">
                            <div className="flex items-center gap-3 text-sm">
                              <span className="flex items-center gap-1">
                                <Trophy className="h-4 w-4 text-yellow-500" />
                                {cert.points} pts
                              </span>
                              <span className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-blue-500" />
                                {cert.modules} módulos
                              </span>
                            </div>
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full gap-2">
                        <FileCheck className="h-4 w-4" />
                        Ver Certificado
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Crown className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Torne-se um Expert Certificado</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Complete trilhas de aprendizado, ganhe certificados reconhecidos pela indústria
              e destaque-se no mercado de tecnologia!
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                <Zap className="h-5 w-5" />
                Começar Primeira Trilha
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Medal className="h-5 w-5" />
                Ver Todas Conquistas
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
