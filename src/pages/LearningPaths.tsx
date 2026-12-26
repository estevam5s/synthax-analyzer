import { useState } from "react";
import { Map, MapPin, CheckCircle2, Lock, Star, Target, TrendingUp, Book, Code, Zap, Search, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function LearningPaths() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const stats = [
    { icon: Map, label: "Trilhas", value: "12+", color: "text-blue-500" },
    { icon: Target, label: "Em Progresso", value: "2", color: "text-green-500" },
    { icon: CheckCircle2, label: "Concluídas", value: "3", color: "text-purple-500" },
    { icon: Star, label: "Pontos", value: "4,560", color: "text-yellow-500" },
  ];

  const paths = [
    {
      id: 1,
      title: "Fundamentos de Programação",
      description: "Comece sua jornada em algoritmos e estruturas de dados do zero.",
      level: "Iniciante",
      duration: "8 semanas",
      modules: 6,
      completedModules: 6,
      progress: 100,
      students: 15420,
      rating: 4.9,
      featured: true,
      icon: "🎓",
      skills: ["Variables", "Loops", "Functions", "Arrays", "Strings"],
      roadmap: [
        { step: 1, title: "Introdução à Lógica", completed: true },
        { step: 2, title: "Variáveis e Tipos de Dados", completed: true },
        { step: 3, title: "Estruturas de Controle", completed: true },
        { step: 4, title: "Funções e Recursão", completed: true },
        { step: 5, title: "Arrays e Strings", completed: true },
        { step: 6, title: "Projeto Final", completed: true },
      ],
    },
    {
      id: 2,
      title: "Estruturas de Dados Essenciais",
      description: "Domine arrays, listas ligadas, pilhas, filas e hash tables.",
      level: "Intermediário",
      duration: "10 semanas",
      modules: 8,
      completedModules: 5,
      progress: 62,
      students: 12340,
      rating: 4.8,
      featured: true,
      icon: "🏗️",
      skills: ["Arrays", "Linked Lists", "Stacks", "Queues", "Hash Tables"],
      roadmap: [
        { step: 1, title: "Arrays Dinâmicos", completed: true },
        { step: 2, title: "Listas Ligadas", completed: true },
        { step: 3, title: "Pilhas (Stacks)", completed: true },
        { step: 4, title: "Filas (Queues)", completed: true },
        { step: 5, title: "Hash Tables", completed: true },
        { step: 6, title: "Sets e Maps", completed: false },
        { step: 7, title: "Aplicações Práticas", completed: false },
        { step: 8, title: "Projeto Integrador", completed: false },
      ],
    },
    {
      id: 3,
      title: "Algoritmos de Busca e Ordenação",
      description: "Aprenda todos os algoritmos clássicos de busca e ordenação.",
      level: "Intermediário",
      duration: "6 semanas",
      modules: 7,
      completedModules: 0,
      progress: 0,
      students: 9870,
      rating: 4.7,
      featured: false,
      icon: "🔍",
      skills: ["Binary Search", "Quick Sort", "Merge Sort", "Heap Sort"],
      roadmap: [
        { step: 1, title: "Busca Linear e Binária", completed: false },
        { step: 2, title: "Bubble e Selection Sort", completed: false },
        { step: 3, title: "Insertion Sort", completed: false },
        { step: 4, title: "Merge Sort", completed: false },
        { step: 5, title: "Quick Sort", completed: false },
        { step: 6, title: "Heap Sort", completed: false },
        { step: 7, title: "Análise de Complexidade", completed: false },
      ],
    },
    {
      id: 4,
      title: "Árvores e Grafos",
      description: "Explore estruturas hierárquicas e algoritmos de grafos.",
      level: "Avançado",
      duration: "12 semanas",
      modules: 10,
      completedModules: 3,
      progress: 30,
      students: 7650,
      rating: 4.9,
      featured: true,
      icon: "🌳",
      skills: ["Binary Trees", "BST", "AVL", "Graphs", "DFS", "BFS"],
      roadmap: [
        { step: 1, title: "Árvores Binárias", completed: true },
        { step: 2, title: "Binary Search Trees", completed: true },
        { step: 3, title: "Árvores AVL", completed: true },
        { step: 4, title: "Red-Black Trees", completed: false },
        { step: 5, title: "Heaps", completed: false },
        { step: 6, title: "Introdução a Grafos", completed: false },
        { step: 7, title: "DFS e BFS", completed: false },
        { step: 8, title: "Dijkstra", completed: false },
        { step: 9, title: "MST Algorithms", completed: false },
        { step: 10, title: "Projeto Final", completed: false },
      ],
    },
    {
      id: 5,
      title: "Programação Dinâmica Completa",
      description: "Mestre em DP: memoization, tabulation e otimização.",
      level: "Avançado",
      duration: "8 semanas",
      modules: 9,
      completedModules: 0,
      progress: 0,
      students: 5430,
      rating: 4.8,
      featured: false,
      icon: "⚡",
      skills: ["Memoization", "Tabulation", "Knapsack", "LCS", "LIS"],
      roadmap: [
        { step: 1, title: "Introdução à DP", completed: false },
        { step: 2, title: "Fibonacci e Memoization", completed: false },
        { step: 3, title: "Tabulation", completed: false },
        { step: 4, title: "Knapsack Problem", completed: false },
        { step: 5, title: "LCS e LIS", completed: false },
        { step: 6, title: "Coin Change", completed: false },
        { step: 7, title: "Matrix Chain", completed: false },
        { step: 8, title: "DP em Grafos", completed: false },
        { step: 9, title: "Problemas Avançados", completed: false },
      ],
    },
    {
      id: 6,
      title: "Preparação para Entrevistas FAANG",
      description: "Prepare-se para entrevistas em Google, Meta, Amazon e mais.",
      level: "Todos",
      duration: "16 semanas",
      modules: 12,
      completedModules: 0,
      progress: 0,
      students: 18920,
      rating: 4.9,
      featured: true,
      icon: "💼",
      skills: ["Coding Interviews", "System Design", "Behavioral"],
      roadmap: [
        { step: 1, title: "Estratégias de Entrevista", completed: false },
        { step: 2, title: "Arrays e Strings", completed: false },
        { step: 3, title: "Two Pointers", completed: false },
        { step: 4, title: "Sliding Window", completed: false },
        { step: 5, title: "Recursão e Backtracking", completed: false },
        { step: 6, title: "DP e Greedy", completed: false },
        { step: 7, title: "Árvores e Grafos", completed: false },
        { step: 8, title: "System Design Básico", completed: false },
        { step: 9, title: "System Design Avançado", completed: false },
        { step: 10, title: "Behavioral Questions", completed: false },
        { step: 11, title: "Mock Interviews", completed: false },
        { step: 12, title: "Revisão Final", completed: false },
      ],
    },
  ];

  const filteredPaths = paths.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         path.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === "all" || path.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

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
              <Map className="h-3 w-3 mr-2 inline" />
              Roadmaps Interativos de Aprendizado
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Trilhas de Aprendizado
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Siga roadmaps estruturados e progressivos. Do básico ao avançado com projetos práticos.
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
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar trilhas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos Níveis</SelectItem>
                    <SelectItem value="Iniciante">Iniciante</SelectItem>
                    <SelectItem value="Intermediário">Intermediário</SelectItem>
                    <SelectItem value="Avançado">Avançado</SelectItem>
                    <SelectItem value="Todos">Todos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="in-progress">Em Progresso</TabsTrigger>
              <TabsTrigger value="completed">Concluídas</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {filteredPaths.map((path) => (
                <Card
                  key={path.id}
                  className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                    path.featured ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-transparent' : ''
                  }`}
                >
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="h-20 w-20 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl flex items-center justify-center text-5xl shadow-lg group-hover:scale-110 transition-transform">
                          {path.icon}
                        </div>
                      </div>

                      <div className="flex-1 space-y-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {path.featured && (
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                <Star className="h-3 w-3 mr-1" />
                                Destaque
                              </Badge>
                            )}
                            <Badge className={`${getLevelColor(path.level)} border`}>
                              {path.level}
                            </Badge>
                            {path.progress === 100 && (
                              <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Concluído
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">
                            {path.title}
                          </CardTitle>
                          <CardDescription className="text-base">
                            {path.description}
                          </CardDescription>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {path.skills.map((skill, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Book className="h-4 w-4 text-blue-500" />
                            <span>{path.modules} módulos</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-green-500" />
                            <span>{path.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-purple-500" />
                            <span>{path.students.toLocaleString()} alunos</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            <span>{path.rating}</span>
                          </div>
                        </div>

                        {path.progress > 0 && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progresso</span>
                              <span className="font-semibold">
                                {path.completedModules}/{path.modules} • {path.progress}%
                              </span>
                            </div>
                            <Progress value={path.progress} className="h-2" />
                          </div>
                        )}

                        <div className="pt-4 border-t">
                          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            Roadmap
                          </h4>
                          <div className="relative">
                            <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-muted"></div>
                            <div className="space-y-3">
                              {path.roadmap.slice(0, 5).map((step) => (
                                <div key={step.step} className="relative flex items-center gap-3 pl-6">
                                  <div className={`absolute left-0 h-4 w-4 rounded-full flex items-center justify-center ${
                                    step.completed
                                      ? 'bg-green-500 text-white'
                                      : 'bg-muted text-muted-foreground'
                                  }`}>
                                    {step.completed && <CheckCircle2 className="h-3 w-3" />}
                                  </div>
                                  <span className={`text-sm ${step.completed ? 'text-muted-foreground' : ''}`}>
                                    {step.title}
                                  </span>
                                </div>
                              ))}
                              {path.roadmap.length > 5 && (
                                <p className="text-xs text-muted-foreground pl-6">
                                  +{path.roadmap.length - 5} etapas adicionais
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <Button
                      className="w-full gap-2"
                      onClick={() => toast.success(`Abrindo trilha: ${path.title}`)}
                      variant={path.progress === 100 ? "outline" : "default"}
                    >
                      {path.progress === 100 ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Revisar Trilha
                        </>
                      ) : path.progress > 0 ? (
                        <>
                          <Code className="h-4 w-4" />
                          Continuar Aprendendo
                        </>
                      ) : (
                        <>
                          <Zap className="h-4 w-4" />
                          Iniciar Trilha
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="in-progress">
              <div className="grid gap-6">
                {filteredPaths.filter(p => p.progress > 0 && p.progress < 100).map((path) => (
                  <Card key={path.id} className="hover:shadow-xl transition-all">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{path.icon}</div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{path.title}</CardTitle>
                          <Progress value={path.progress} className="mt-3 h-2" />
                          <p className="text-sm text-muted-foreground mt-2">
                            {path.completedModules}/{path.modules} módulos • {path.progress}%
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => toast.info(`Continuando: ${path.title}`)}>
                        Continuar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredPaths.filter(p => p.progress === 100).map((path) => (
                  <Card key={path.id} className="border-green-500/50 bg-green-500/5 hover:shadow-xl transition-all">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{path.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                              Concluído
                            </Badge>
                          </div>
                          <CardTitle className="text-lg">{path.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-2">
                            {path.modules} módulos • {path.rating} ⭐
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full">Revisar</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-green-500/10 to-blue-500/10 border-green-500/20">
          <CardContent className="p-12 text-center space-y-6">
            <Map className="h-16 w-16 mx-auto text-green-500" />
            <h2 className="text-3xl font-bold">Comece Sua Jornada Hoje</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Escolha uma trilha estruturada, aprenda no seu ritmo e domine algoritmos
              e estruturas de dados com projetos práticos e reais!
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                <Zap className="h-5 w-5" />
                Explorar Trilhas
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Target className="h-5 w-5" />
                Ver Meu Progresso
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
