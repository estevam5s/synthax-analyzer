import { useState } from "react";
import { FlaskConical, Code, Trophy, Clock, Star, Users, Search, Filter, CheckCircle2, Lock, Play, TrendingUp, Award, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Labs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const stats = [
    { icon: FlaskConical, label: "Laboratórios", value: "50+", color: "text-blue-500" },
    { icon: Users, label: "Praticando", value: "1.2k", color: "text-green-500" },
    { icon: Trophy, label: "Concluídos", value: "856", color: "text-yellow-500" },
    { icon: Star, label: "Avaliação", value: "4.9", color: "text-purple-500" },
  ];

  const labs = [
    {
      id: 1,
      title: "Estruturas de Dados Básicas",
      description: "Domine arrays, listas ligadas, pilhas e filas através de exercícios práticos e desafios progressivos",
      category: "Estruturas de Dados",
      difficulty: "Iniciante",
      exercises: 12,
      completedExercises: 8,
      duration: "3-4 horas",
      participants: 1234,
      rating: 4.8,
      tags: ["Arrays", "Listas", "Pilhas", "Filas"],
      locked: false,
      featured: true,
    },
    {
      id: 2,
      title: "Algoritmos de Ordenação",
      description: "Implemente e visualize Bubble Sort, Quick Sort, Merge Sort e análise de complexidade temporal",
      category: "Algoritmos",
      difficulty: "Intermediário",
      exercises: 8,
      completedExercises: 0,
      duration: "5-6 horas",
      participants: 987,
      rating: 4.9,
      tags: ["Sorting", "Big O", "Otimização"],
      locked: false,
      featured: true,
    },
    {
      id: 3,
      title: "Árvores e Grafos",
      description: "Explore BST, AVL, árvores Red-Black, DFS, BFS e algoritmos de caminho mínimo",
      category: "Estruturas Avançadas",
      difficulty: "Avançado",
      exercises: 15,
      completedExercises: 0,
      duration: "8-10 horas",
      participants: 543,
      rating: 4.7,
      tags: ["Árvores", "Grafos", "Traversal"],
      locked: false,
      featured: false,
    },
    {
      id: 4,
      title: "Programação Dinâmica",
      description: "Resolva problemas clássicos usando memoização e tabulação. Fibonacci, Knapsack, LCS e mais",
      category: "Algoritmos",
      difficulty: "Avançado",
      exercises: 10,
      completedExercises: 0,
      duration: "6-8 horas",
      participants: 432,
      rating: 4.6,
      tags: ["DP", "Otimização", "Memoização"],
      locked: false,
      featured: false,
    },
    {
      id: 5,
      title: "Algoritmos de Busca",
      description: "Binary Search, Linear Search, Jump Search e técnicas de otimização de busca",
      category: "Algoritmos",
      difficulty: "Iniciante",
      exercises: 6,
      completedExercises: 6,
      duration: "2-3 horas",
      participants: 1543,
      rating: 4.9,
      tags: ["Busca", "Otimização"],
      locked: false,
      featured: false,
    },
    {
      id: 6,
      title: "Hash Tables e Maps",
      description: "Compreenda funções hash, colisões e implementação de hash tables eficientes",
      category: "Estruturas de Dados",
      difficulty: "Intermediário",
      exercises: 9,
      completedExercises: 2,
      duration: "4-5 horas",
      participants: 876,
      rating: 4.7,
      tags: ["Hashing", "Maps", "Sets"],
      locked: false,
      featured: false,
    },
    {
      id: 7,
      title: "Backtracking e Recursão",
      description: "N-Queens, Sudoku Solver, permutações e problemas de backtracking clássicos",
      category: "Técnicas Avançadas",
      difficulty: "Avançado",
      exercises: 12,
      completedExercises: 0,
      duration: "7-9 horas",
      participants: 321,
      rating: 4.8,
      tags: ["Recursão", "Backtracking"],
      locked: true,
      featured: false,
    },
    {
      id: 8,
      title: "Algoritmos Greedy",
      description: "Activity Selection, Huffman Coding, Dijkstra e problemas gulosos otimizados",
      category: "Algoritmos",
      difficulty: "Intermediário",
      exercises: 8,
      completedExercises: 0,
      duration: "5-6 horas",
      participants: 654,
      rating: 4.5,
      tags: ["Greedy", "Otimização"],
      locked: false,
      featured: false,
    },
  ];

  const categories = ["all", "Estruturas de Dados", "Algoritmos", "Estruturas Avançadas", "Técnicas Avançadas"];

  const filteredLabs = labs.filter(lab => {
    const matchesSearch = lab.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lab.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === "all" || lab.difficulty === selectedDifficulty;
    const matchesCategory = selectedCategory === "all" || lab.category === selectedCategory;
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Iniciante": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Intermediário": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Avançado": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const handleStartLab = (lab: typeof labs[0]) => {
    if (lab.locked) {
      toast.error("Este laboratório está bloqueado. Complete os anteriores para desbloquear!");
      return;
    }
    toast.success(`Iniciando laboratório: ${lab.title}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <FlaskConical className="h-3 w-3 mr-2 inline" />
              Aprendizado Prático Interativo
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Laboratórios Práticos
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Aprenda fazendo! Pratique algoritmos e estruturas de dados com exercícios interativos,
              feedback em tempo real e análise de complexidade automática.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all">
                <CardContent className="p-6 text-center">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 border-2 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar laboratórios por nome, descrição ou tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas Categorias</SelectItem>
                    {categories.filter(c => c !== "all").map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Dificuldade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="Iniciante">Iniciante</SelectItem>
                    <SelectItem value="Intermediário">Intermediário</SelectItem>
                    <SelectItem value="Avançado">Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Labs Grid */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="featured">Em Destaque</TabsTrigger>
              <TabsTrigger value="in-progress">Em Progresso</TabsTrigger>
              <TabsTrigger value="completed">Concluídos</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredLabs.map((lab) => (
                  <Card
                    key={lab.id}
                    className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                      lab.featured ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-transparent' : ''
                    } ${lab.locked ? 'opacity-60' : ''}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {lab.featured && (
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                <Star className="h-3 w-3 mr-1" />
                                Destaque
                              </Badge>
                            )}
                            {lab.locked && (
                              <Badge variant="outline" className="border-orange-500/50">
                                <Lock className="h-3 w-3 mr-1" />
                                Bloqueado
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                            {lab.title}
                          </CardTitle>
                          <CardDescription className="text-sm leading-relaxed">
                            {lab.description}
                          </CardDescription>
                        </div>
                        <Badge className={`${getDifficultyColor(lab.difficulty)} border`}>
                          {lab.difficulty}
                        </Badge>
                      </div>

                      {/* Progress Bar */}
                      {lab.completedExercises > 0 && (
                        <div className="space-y-2 pt-3 border-t">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Progresso</span>
                            <span className="font-semibold">
                              {lab.completedExercises}/{lab.exercises} exercícios
                            </span>
                          </div>
                          <Progress
                            value={(lab.completedExercises / lab.exercises) * 100}
                            className="h-2"
                          />
                        </div>
                      )}
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {lab.tags.map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground border-t pt-4">
                        <div className="flex items-center gap-2">
                          <Code className="h-4 w-4" />
                          <span>{lab.exercises} ex.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{lab.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          <span>{lab.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{lab.participants.toLocaleString()} praticando</span>
                      </div>

                      {/* Action Button */}
                      <Button
                        className="w-full gap-2"
                        onClick={() => handleStartLab(lab)}
                        disabled={lab.locked}
                      >
                        {lab.locked ? (
                          <>
                            <Lock className="h-4 w-4" />
                            Bloqueado
                          </>
                        ) : lab.completedExercises > 0 ? (
                          <>
                            <Play className="h-4 w-4" />
                            Continuar
                          </>
                        ) : (
                          <>
                            <Zap className="h-4 w-4" />
                            Iniciar Laboratório
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="featured">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredLabs.filter(lab => lab.featured).map((lab) => (
                  <Card key={lab.id} className="border-primary/50">
                    <CardHeader>
                      <CardTitle>{lab.title}</CardTitle>
                      <CardDescription>{lab.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => handleStartLab(lab)}>
                        Iniciar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="in-progress">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredLabs.filter(lab => lab.completedExercises > 0 && lab.completedExercises < lab.exercises).map((lab) => (
                  <Card key={lab.id}>
                    <CardHeader>
                      <CardTitle>{lab.title}</CardTitle>
                      <Progress value={(lab.completedExercises / lab.exercises) * 100} className="mt-2" />
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => handleStartLab(lab)}>
                        Continuar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                {filteredLabs.filter(lab => lab.completedExercises > 0 && lab.completedExercises < lab.exercises).length === 0 && (
                  <Card className="col-span-2">
                    <CardContent className="text-center py-12">
                      <p className="text-muted-foreground">Nenhum laboratório em progresso</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredLabs.filter(lab => lab.completedExercises === lab.exercises).map((lab) => (
                  <Card key={lab.id} className="border-green-500/50 bg-green-500/5">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <CardTitle>{lab.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full" onClick={() => handleStartLab(lab)}>
                        Revisar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                {filteredLabs.filter(lab => lab.completedExercises === lab.exercises).length === 0 && (
                  <Card className="col-span-2">
                    <CardContent className="text-center py-12">
                      <p className="text-muted-foreground">Nenhum laboratório concluído ainda</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Award className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Pronto para o Próximo Nível?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Complete laboratórios, ganhe certificados e desbloqueie conteúdo avançado.
              Junte-se a milhares de desenvolvedores aprendendo algoritmos!
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                <Trophy className="h-5 w-5" />
                Ver Certificações
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Users className="h-5 w-5" />
                Entrar na Comunidade
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
