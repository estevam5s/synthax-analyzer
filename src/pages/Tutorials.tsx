import { useState } from "react";
import { Lightbulb, BookOpen, Code, Clock, Star, TrendingUp, Search, Filter, Play, CheckCircle2, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Tutorials() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const stats = [
    { icon: BookOpen, label: "Tutoriais", value: "120+", color: "text-blue-500" },
    { icon: Play, label: "Assistidos", value: "45", color: "text-green-500" },
    { icon: Star, label: "Avaliação", value: "4.9", color: "text-yellow-500" },
    { icon: TrendingUp, label: "Novos/Semana", value: "5", color: "text-purple-500" },
  ];

  const tutorials = [
    {
      id: 1,
      title: "Implementando Binary Search do Zero",
      description: "Aprenda a implementar busca binária em JavaScript com complexidade O(log n). Inclui visualização passo-a-passo.",
      category: "Algoritmos de Busca",
      difficulty: "Iniciante",
      duration: "15 min",
      views: 12543,
      rating: 4.9,
      completed: true,
      steps: 5,
      language: "JavaScript",
      author: "Ana Silva",
      thumbnail: "🔍",
      tags: ["Binary Search", "Arrays", "Recursão"],
    },
    {
      id: 2,
      title: "Quick Sort: Implementação e Otimização",
      description: "Guia completo sobre Quick Sort. Particionamento, escolha de pivot e análise de complexidade.",
      category: "Ordenação",
      difficulty: "Intermediário",
      duration: "25 min",
      views: 8932,
      rating: 4.8,
      completed: false,
      steps: 8,
      language: "Python",
      author: "Carlos Santos",
      thumbnail: "⚡",
      tags: ["Sorting", "Divide & Conquer"],
    },
    {
      id: 3,
      title: "Estrutura de Dados: Pilhas e Filas",
      description: "Implemente pilhas e filas do zero. Casos de uso reais e aplicações práticas.",
      category: "Estruturas de Dados",
      difficulty: "Iniciante",
      duration: "20 min",
      views: 15678,
      rating: 4.9,
      completed: true,
      steps: 6,
      language: "JavaScript",
      author: "Maria Oliveira",
      thumbnail: "📚",
      tags: ["Stack", "Queue", "LIFO", "FIFO"],
    },
    {
      id: 4,
      title: "Árvores Binárias de Busca (BST)",
      description: "Construa uma BST completa com inserção, busca, remoção e travessias (inorder, preorder, postorder).",
      category: "Estruturas de Dados",
      difficulty: "Intermediário",
      duration: "35 min",
      views: 7821,
      rating: 4.7,
      completed: false,
      steps: 10,
      language: "Java",
      author: "João Pereira",
      thumbnail: "🌳",
      tags: ["BST", "Trees", "Recursão"],
    },
    {
      id: 5,
      title: "Programação Dinâmica: Fibonacci",
      description: "Três abordagens para Fibonacci: recursiva, memoização e tabulação. Compare performance.",
      category: "Programação Dinâmica",
      difficulty: "Intermediário",
      duration: "30 min",
      views: 9432,
      rating: 4.8,
      completed: true,
      steps: 7,
      language: "Python",
      author: "Ana Silva",
      thumbnail: "💎",
      tags: ["DP", "Memoização", "Otimização"],
    },
    {
      id: 6,
      title: "Hash Tables: Implementação Completa",
      description: "Crie uma hash table do zero. Funções hash, tratamento de colisões e rehashing.",
      category: "Estruturas de Dados",
      difficulty: "Avançado",
      duration: "40 min",
      views: 6234,
      rating: 4.6,
      completed: false,
      steps: 12,
      language: "C++",
      author: "Carlos Santos",
      thumbnail: "🔐",
      tags: ["Hash", "Colisões", "Chaining"],
    },
  ];

  const categories = ["all", "Algoritmos de Busca", "Ordenação", "Estruturas de Dados", "Programação Dinâmica", "Grafos"];

  const filteredTutorials = tutorials.filter(tut => {
    const matchesSearch = tut.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tut.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || tut.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Iniciante": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Intermediário": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Avançado": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <Lightbulb className="h-3 w-3 mr-2 inline" />
              Guias Passo-a-Passo Interativos
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Tutoriais Práticos
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Aprenda algoritmos e estruturas de dados através de tutoriais detalhados com código,
              explicações visuais e exercícios práticos.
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
                    placeholder="Buscar tutoriais..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-[220px]">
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
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="completed">Concluídos</TabsTrigger>
              <TabsTrigger value="popular">Populares</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredTutorials.map((tutorial) => (
                  <Card key={tutorial.id} className="group hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-yellow-500/20 rounded-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                            {tutorial.thumbnail}
                          </div>
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {tutorial.title}
                            </CardTitle>
                            {tutorial.completed && (
                              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                            )}
                          </div>
                          <CardDescription className="text-sm">
                            {tutorial.description}
                          </CardDescription>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge className={`${getDifficultyColor(tutorial.difficulty)} border`}>
                          {tutorial.difficulty}
                        </Badge>
                        <Badge variant="outline">{tutorial.language}</Badge>
                        {tutorial.tags.slice(0, 2).map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{tutorial.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Code className="h-4 w-4" />
                          <span>{tutorial.steps} passos</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          <span>{tutorial.rating}</span>
                        </div>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        Por {tutorial.author} • {tutorial.views.toLocaleString()} visualizações
                      </div>

                      <Button
                        className="w-full gap-2"
                        onClick={() => toast.success(`Abrindo tutorial: ${tutorial.title}`)}
                      >
                        <Play className="h-4 w-4" />
                        {tutorial.completed ? 'Revisar Tutorial' : 'Iniciar Tutorial'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredTutorials.filter(t => t.completed).map((tutorial) => (
                  <Card key={tutorial.id} className="border-green-500/50 bg-green-500/5">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                        <div className="flex-1">
                          <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            {tutorial.category} • {tutorial.duration}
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

            <TabsContent value="popular">
              <div className="grid gap-6 md:grid-cols-2">
                {filteredTutorials.sort((a, b) => b.views - a.views).slice(0, 6).map((tutorial) => (
                  <Card key={tutorial.id} className="hover:shadow-xl transition-all">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{tutorial.thumbnail}</div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                          <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                            <span>{tutorial.views.toLocaleString()} views</span>
                            <span className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                              {tutorial.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">Iniciar</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-yellow-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Award className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Crie Seu Próprio Tutorial</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compartilhe seu conhecimento! Crie tutoriais e ajude milhares de desenvolvedores.
            </p>
            <Button size="lg" className="gap-2">
              <Lightbulb className="h-5 w-5" />
              Criar Tutorial
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
