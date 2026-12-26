import { useState } from "react";
import { Target, Code, Trophy, Zap, CheckCircle2, XCircle, Clock, TrendingUp, Award, Filter, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Exercises() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const stats = [
    { icon: Target, label: "Exercícios", value: "500+", color: "text-blue-500" },
    { icon: CheckCircle2, label: "Resolvidos", value: "156", color: "text-green-500" },
    { icon: Trophy, label: "Pontos", value: "2,340", color: "text-yellow-500" },
    { icon: TrendingUp, label: "Streak", value: "7 dias", color: "text-purple-500" },
  ];

  const exercises = [
    {
      id: 1,
      title: "Two Sum",
      description: "Dado um array de inteiros, retorne os índices dos dois números que somam um valor alvo específico.",
      difficulty: "Fácil",
      category: "Arrays",
      points: 10,
      solved: true,
      attempts: 2,
      acceptanceRate: 48.2,
      tags: ["Hash Table", "Arrays"],
    },
    {
      id: 2,
      title: "Valid Parentheses",
      description: "Determine se uma string com parênteses, chaves e colchetes está corretamente balanceada.",
      difficulty: "Fácil",
      category: "Pilhas",
      points: 10,
      solved: true,
      attempts: 1,
      acceptanceRate: 42.1,
      tags: ["Stack", "String"],
    },
    {
      id: 3,
      title: "Merge Two Sorted Lists",
      description: "Mescle duas listas ligadas ordenadas em uma única lista ordenada.",
      difficulty: "Fácil",
      category: "Listas Ligadas",
      points: 15,
      solved: false,
      attempts: 0,
      acceptanceRate: 59.8,
      tags: ["Linked List", "Recursão"],
    },
    {
      id: 4,
      title: "Binary Search",
      description: "Implemente busca binária em um array ordenado.",
      difficulty: "Fácil",
      category: "Busca",
      points: 10,
      solved: true,
      attempts: 1,
      acceptanceRate: 56.4,
      tags: ["Binary Search", "Arrays"],
    },
    {
      id: 5,
      title: "Longest Substring Without Repeating Characters",
      description: "Encontre o comprimento da maior substring sem caracteres repetidos.",
      difficulty: "Médio",
      category: "Strings",
      points: 25,
      solved: false,
      attempts: 3,
      acceptanceRate: 33.7,
      tags: ["Hash Table", "Sliding Window"],
    },
    {
      id: 6,
      title: "3Sum",
      description: "Encontre todas as triplas únicas no array que somam zero.",
      difficulty: "Médio",
      category: "Arrays",
      points: 25,
      solved: false,
      attempts: 0,
      acceptanceRate: 31.2,
      tags: ["Arrays", "Two Pointers"],
    },
    {
      id: 7,
      title: "Maximum Subarray",
      description: "Encontre o subarray contíguo com a maior soma (Algoritmo de Kadane).",
      difficulty: "Médio",
      category: "Arrays",
      points: 20,
      solved: true,
      attempts: 2,
      acceptanceRate: 50.1,
      tags: ["Arrays", "DP", "Divide & Conquer"],
    },
    {
      id: 8,
      title: "Coin Change",
      description: "Dado um array de moedas e um valor, retorne o número mínimo de moedas necessárias.",
      difficulty: "Médio",
      category: "Programação Dinâmica",
      points: 30,
      solved: false,
      attempts: 0,
      acceptanceRate: 41.3,
      tags: ["DP", "Breadth-First Search"],
    },
    {
      id: 9,
      title: "Merge Intervals",
      description: "Mescle todos os intervalos que se sobrepõem.",
      difficulty: "Médio",
      category: "Arrays",
      points: 25,
      solved: true,
      attempts: 1,
      acceptanceRate: 45.8,
      tags: ["Arrays", "Sorting"],
    },
    {
      id: 10,
      title: "Word Ladder",
      description: "Transforme uma palavra em outra, mudando uma letra por vez.",
      difficulty: "Difícil",
      category: "Grafos",
      points: 50,
      solved: false,
      attempts: 0,
      acceptanceRate: 37.5,
      tags: ["Hash Table", "BFS"],
    },
  ];

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ex.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === "all" || ex.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Fácil": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Médio": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "Difícil": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <Target className="h-3 w-3 mr-2 inline" />
              Pratique e Aprimore suas Habilidades
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-green-500 to-blue-500 bg-clip-text text-transparent">
              Exercícios Práticos
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Resolva problemas de algoritmos, teste seu código em tempo real e prepare-se para entrevistas técnicas.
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
                    placeholder="Buscar exercícios..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Dificuldade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="Fácil">Fácil</SelectItem>
                    <SelectItem value="Médio">Médio</SelectItem>
                    <SelectItem value="Difícil">Difícil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="solved">Resolvidos</TabsTrigger>
              <TabsTrigger value="unsolved">Não Resolvidos</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="grid gap-4">
                {filteredExercises.map((exercise) => (
                  <Card key={exercise.id} className="group hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="flex items-center gap-4 flex-shrink-0">
                          {exercise.solved ? (
                            <div className="h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center">
                              <CheckCircle2 className="h-6 w-6 text-green-500" />
                            </div>
                          ) : exercise.attempts > 0 ? (
                            <div className="h-12 w-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                              <Clock className="h-6 w-6 text-yellow-500" />
                            </div>
                          ) : (
                            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                              <Code className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-1">
                                {exercise.id}. {exercise.title}
                              </h3>
                              <p className="text-sm text-muted-foreground">{exercise.description}</p>
                            </div>
                            <Badge className={`${getDifficultyColor(exercise.difficulty)} border flex-shrink-0`}>
                              {exercise.difficulty}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Trophy className="h-4 w-4 text-yellow-500" />
                              {exercise.points} pontos
                            </span>
                            <span>•</span>
                            <span>{exercise.acceptanceRate}% aceitação</span>
                            {exercise.attempts > 0 && (
                              <>
                                <span>•</span>
                                <span>{exercise.attempts} tentativa{exercise.attempts > 1 ? 's' : ''}</span>
                              </>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {exercise.tags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button
                          className="gap-2 flex-shrink-0"
                          onClick={() => toast.info(`Abrindo exercício: ${exercise.title}`)}
                        >
                          <Zap className="h-4 w-4" />
                          {exercise.solved ? 'Revisar' : 'Resolver'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="solved">
              <div className="grid gap-4">
                {filteredExercises.filter(ex => ex.solved).map((exercise) => (
                  <Card key={exercise.id} className="border-green-500/50 bg-green-500/5">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{exercise.title}</h3>
                          <p className="text-sm text-muted-foreground">{exercise.attempts} tentativa{exercise.attempts > 1 ? 's' : ''} • {exercise.points} pontos</p>
                        </div>
                        <Button variant="outline">Revisar</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="unsolved">
              <div className="grid gap-4">
                {filteredExercises.filter(ex => !ex.solved).map((exercise) => (
                  <Card key={exercise.id} className="hover:shadow-xl transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <Code className="h-8 w-8 text-primary" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{exercise.title}</h3>
                          <p className="text-sm text-muted-foreground">{exercise.points} pontos • {exercise.acceptanceRate}% aceitação</p>
                        </div>
                        <Button>Resolver</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-blue-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Award className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Complete Desafios Diários</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Resolva o desafio do dia, mantenha seu streak e ganhe recompensas exclusivas!
            </p>
            <Button size="lg" className="gap-2">
              <Trophy className="h-5 w-5" />
              Ver Desafio de Hoje
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
