import { useState } from "react";
import { FileText, Download, BookOpen, Star, Eye, Search, Filter, TrendingUp, File, FileCode, Presentation, Video, BookMarked, Award, Sparkles, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Materials() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const stats = [
    { icon: FileText, label: "Materiais", value: "150+", color: "text-blue-500" },
    { icon: Download, label: "Downloads", value: "45k", color: "text-green-500" },
    { icon: BookOpen, label: "Leituras", value: "89k", color: "text-purple-500" },
    { icon: Star, label: "Avaliação", value: "4.8", color: "text-yellow-500" },
  ];

  const materials = [
    {
      id: 1,
      title: "Introdução a Algoritmos - Thomas H. Cormen",
      description: "Livro completo sobre fundamentos de algoritmos, análise de complexidade e estruturas de dados. Edição traduzida com exemplos práticos.",
      type: "PDF",
      category: "Fundamentos",
      pages: 1312,
      size: "15.8 MB",
      downloads: 12543,
      views: 34521,
      rating: 4.9,
      author: "Thomas H. Cormen",
      featured: true,
      thumbnail: "📘",
      tags: ["Algoritmos", "Estruturas de Dados", "Big O", "Clássico"],
      updatedAt: "2024-01-15",
    },
    {
      id: 2,
      title: "Estruturas de Dados em JavaScript",
      description: "Guia prático de implementação de estruturas de dados usando JavaScript moderno (ES6+). Inclui exemplos de código e exercícios.",
      type: "PDF",
      category: "Estruturas de Dados",
      pages: 245,
      size: "8.2 MB",
      downloads: 8932,
      views: 21043,
      rating: 4.7,
      author: "AlgoMaster Team",
      featured: true,
      thumbnail: "📗",
      tags: ["JavaScript", "ES6", "Prático"],
      updatedAt: "2024-02-10",
    },
    {
      id: 3,
      title: "Big O Notation - Guia Completo",
      description: "Domine análise de complexidade algorítmica com exemplos visuais, gráficos comparativos e casos práticos de otimização.",
      type: "PDF",
      category: "Análise de Complexidade",
      pages: 67,
      size: "4.1 MB",
      downloads: 15678,
      views: 42156,
      rating: 4.9,
      author: "Dr. Ana Silva",
      featured: true,
      thumbnail: "📊",
      tags: ["Big O", "Complexidade", "Otimização"],
      updatedAt: "2024-01-28",
    },
    {
      id: 4,
      title: "Algoritmos de Grafos - Slides Interativos",
      description: "Apresentação completa sobre algoritmos de grafos: DFS, BFS, Dijkstra, Bellman-Ford, Floyd-Warshall com animações.",
      type: "Slides",
      category: "Grafos",
      pages: 156,
      size: "12.5 MB",
      downloads: 6234,
      views: 18932,
      rating: 4.6,
      author: "Prof. Carlos Santos",
      featured: false,
      thumbnail: "🎯",
      tags: ["Grafos", "DFS", "BFS", "Dijkstra"],
      updatedAt: "2024-02-05",
    },
    {
      id: 5,
      title: "Programação Dinâmica - Workshop",
      description: "Material de workshop sobre técnicas de programação dinâmica. Fibonacci, Knapsack, LCS, LIS e muito mais.",
      type: "PDF",
      category: "Programação Dinâmica",
      pages: 89,
      size: "5.6 MB",
      downloads: 5432,
      views: 14521,
      rating: 4.8,
      author: "AlgoMaster Team",
      featured: false,
      thumbnail: "⚡",
      tags: ["DP", "Memoização", "Otimização"],
      updatedAt: "2024-01-20",
    },
    {
      id: 6,
      title: "Árvores Binárias de Busca - Tutorial Visual",
      description: "Aprenda BST, AVL, Red-Black Trees através de diagramas coloridos e implementações passo-a-passo.",
      type: "PDF",
      category: "Estruturas de Dados",
      pages: 124,
      size: "9.3 MB",
      downloads: 7821,
      views: 19654,
      rating: 4.7,
      author: "Maria Oliveira",
      featured: false,
      thumbnail: "🌳",
      tags: ["Árvores", "BST", "AVL", "Red-Black"],
      updatedAt: "2024-02-12",
    },
    {
      id: 7,
      title: "Algoritmos de Ordenação - Comparativo",
      description: "Análise detalhada de todos os algoritmos de ordenação: complexidade, casos de uso, implementações e benchmarks.",
      type: "Slides",
      category: "Ordenação",
      pages: 98,
      size: "7.8 MB",
      downloads: 9821,
      views: 25436,
      rating: 4.8,
      author: "João Pereira",
      featured: false,
      thumbnail: "🔄",
      tags: ["Sorting", "Quick Sort", "Merge Sort"],
      updatedAt: "2024-01-18",
    },
    {
      id: 8,
      title: "Hash Tables e Funções Hash",
      description: "Entenda o funcionamento interno de hash tables, tratamento de colisões e otimização de funções hash.",
      type: "PDF",
      category: "Estruturas de Dados",
      pages: 78,
      size: "6.2 MB",
      downloads: 6543,
      views: 17832,
      rating: 4.5,
      author: "AlgoMaster Team",
      featured: false,
      thumbnail: "🔐",
      tags: ["Hash", "Maps", "Colisões"],
      updatedAt: "2024-02-08",
    },
    {
      id: 9,
      title: "Preparação para Entrevistas Técnicas",
      description: "200+ questões de algoritmos com soluções detalhadas, dicas de otimização e análise de complexidade.",
      type: "PDF",
      category: "Entrevistas",
      pages: 342,
      size: "18.4 MB",
      downloads: 18932,
      views: 48721,
      rating: 4.9,
      author: "Tech Interview Pro",
      featured: true,
      thumbnail: "💼",
      tags: ["Entrevistas", "LeetCode", "Preparação"],
      updatedAt: "2024-02-14",
    },
  ];

  const categories = ["all", "Fundamentos", "Estruturas de Dados", "Análise de Complexidade", "Grafos", "Programação Dinâmica", "Ordenação", "Entrevistas"];
  const types = ["all", "PDF", "Slides", "Video", "eBook"];

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         material.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || material.category === selectedCategory;
    const matchesType = selectedType === "all" || material.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "PDF": return File;
      case "Slides": return Presentation;
      case "Video": return Video;
      case "eBook": return BookMarked;
      default: return FileText;
    }
  };

  const handleDownload = (material: typeof materials[0]) => {
    toast.success(`Download iniciado: ${material.title}`);
  };

  const handlePreview = (material: typeof materials[0]) => {
    toast.info(`Abrindo preview: ${material.title}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <FileText className="h-3 w-3 mr-2 inline" />
              Biblioteca Digital Completa
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Materiais de Estudo
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Acesse nossa biblioteca completa com PDFs, slides, vídeos e eBooks.
              Conteúdo curado por especialistas para acelerar seu aprendizado.
            </p>
          </div>

          {/* Stats Grid */}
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

          {/* Search and Filters */}
          <Card className="mb-8 border-2 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por título, autor, tags..."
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
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-full md:w-[150px]">
                    <FileText className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos Tipos</SelectItem>
                    {types.filter(t => t !== "all").map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Materials Grid */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="featured">Em Destaque</TabsTrigger>
              <TabsTrigger value="popular">Mais Baixados</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              <div className="grid gap-6">
                {filteredMaterials.map((material) => {
                  const TypeIcon = getTypeIcon(material.type);
                  return (
                    <Card
                      key={material.id}
                      className={`group hover:shadow-2xl transition-all hover:-translate-y-1 ${
                        material.featured ? 'border-primary/50 bg-gradient-to-r from-primary/5 via-purple-500/5 to-pink-500/5' : ''
                      }`}
                    >
                      <CardHeader>
                        <div className="flex flex-col md:flex-row gap-6">
                          {/* Thumbnail */}
                          <div className="flex-shrink-0">
                            <div className="w-24 h-32 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg flex items-center justify-center text-5xl shadow-lg group-hover:scale-105 transition-transform">
                              {material.thumbnail}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                  {material.featured && (
                                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                      <Sparkles className="h-3 w-3 mr-1" />
                                      Destaque
                                    </Badge>
                                  )}
                                  <Badge variant="outline" className="gap-1">
                                    <TypeIcon className="h-3 w-3" />
                                    {material.type}
                                  </Badge>
                                  <Badge variant="secondary">{material.category}</Badge>
                                </div>
                                <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">
                                  {material.title}
                                </CardTitle>
                                <CardDescription className="text-base leading-relaxed">
                                  {material.description}
                                </CardDescription>
                              </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {material.tags.map((tag, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            {/* Meta Info */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-muted-foreground pt-3 border-t">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                <span>{material.pages} págs</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Download className="h-4 w-4" />
                                <span>{material.downloads.toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Eye className="h-4 w-4" />
                                <span>{material.views.toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                <span>{material.rating}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                <span>{material.size}</span>
                              </div>
                            </div>

                            <div className="text-sm text-muted-foreground">
                              <span className="font-medium">Autor:</span> {material.author}
                              <span className="mx-2">•</span>
                              <span>Atualizado: {new Date(material.updatedAt).toLocaleDateString('pt-BR')}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="flex flex-wrap gap-3">
                          <Button className="gap-2 flex-1 sm:flex-none" onClick={() => handleDownload(material)}>
                            <Download className="h-4 w-4" />
                            Baixar Material
                          </Button>
                          <Button variant="outline" className="gap-2 flex-1 sm:flex-none" onClick={() => handlePreview(material)}>
                            <Eye className="h-4 w-4" />
                            Preview
                          </Button>
                          <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
                            <ExternalLink className="h-4 w-4" />
                            Abrir
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="featured">
              <div className="grid gap-6">
                {filteredMaterials.filter(m => m.featured).map((material) => {
                  const TypeIcon = getTypeIcon(material.type);
                  return (
                    <Card key={material.id} className="border-primary/50 hover:shadow-xl transition-all">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="text-4xl">{material.thumbnail}</div>
                          <div className="flex-1">
                            <CardTitle>{material.title}</CardTitle>
                            <CardDescription>{material.description}</CardDescription>
                          </div>
                          <Button onClick={() => handleDownload(material)}>
                            <Download className="h-4 w-4 mr-2" />
                            Baixar
                          </Button>
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="popular">
              <div className="grid gap-6">
                {filteredMaterials
                  .sort((a, b) => b.downloads - a.downloads)
                  .slice(0, 5)
                  .map((material, index) => (
                    <Card key={material.id} className="hover:shadow-xl transition-all">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="text-3xl font-bold text-primary">#{index + 1}</div>
                          <div className="text-4xl">{material.thumbnail}</div>
                          <div className="flex-1">
                            <CardTitle>{material.title}</CardTitle>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Download className="h-4 w-4" />
                                {material.downloads.toLocaleString()} downloads
                              </span>
                              <span className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                {material.rating}
                              </span>
                            </div>
                          </div>
                          <Button onClick={() => handleDownload(material)}>Baixar</Button>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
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
            <h2 className="text-3xl font-bold">Material Exclusivo Premium</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Assine nosso plano premium e tenha acesso a materiais exclusivos, vídeo-aulas
              e conteúdo atualizado semanalmente por especialistas da indústria.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-5 w-5" />
                Tornar-se Premium
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <BookOpen className="h-5 w-5" />
                Explorar Gratuitos
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
