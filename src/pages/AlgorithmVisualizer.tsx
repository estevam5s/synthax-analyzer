import { useState } from "react";
import { Puzzle, Play, Pause, RotateCcw, Zap, Settings, Download, Share2, Code, BookOpen, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function AlgorithmVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState([50]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubble-sort");
  const [arraySize, setArraySize] = useState(20);

  const algorithms = {
    sorting: [
      { id: "bubble-sort", name: "Bubble Sort", complexity: "O(n²)", difficulty: "Fácil", color: "blue" },
      { id: "quick-sort", name: "Quick Sort", complexity: "O(n log n)", difficulty: "Médio", color: "green" },
      { id: "merge-sort", name: "Merge Sort", complexity: "O(n log n)", difficulty: "Médio", color: "purple" },
      { id: "heap-sort", name: "Heap Sort", complexity: "O(n log n)", difficulty: "Difícil", color: "orange" },
      { id: "insertion-sort", name: "Insertion Sort", complexity: "O(n²)", difficulty: "Fácil", color: "cyan" },
      { id: "selection-sort", name: "Selection Sort", complexity: "O(n²)", difficulty: "Fácil", color: "pink" },
    ],
    searching: [
      { id: "binary-search", name: "Binary Search", complexity: "O(log n)", difficulty: "Fácil", color: "indigo" },
      { id: "linear-search", name: "Linear Search", complexity: "O(n)", difficulty: "Fácil", color: "teal" },
      { id: "jump-search", name: "Jump Search", complexity: "O(√n)", difficulty: "Médio", color: "red" },
    ],
    graph: [
      { id: "bfs", name: "Breadth-First Search", complexity: "O(V+E)", difficulty: "Médio", color: "violet" },
      { id: "dfs", name: "Depth-First Search", complexity: "O(V+E)", difficulty: "Médio", color: "amber" },
      { id: "dijkstra", name: "Dijkstra's Algorithm", complexity: "O(V²)", difficulty: "Difícil", color: "rose" },
      { id: "a-star", name: "A* Algorithm", complexity: "O(b^d)", difficulty: "Difícil", color: "emerald" },
    ],
    trees: [
      { id: "bst-insert", name: "BST Insert", complexity: "O(log n)", difficulty: "Médio", color: "lime" },
      { id: "avl-rotation", name: "AVL Rotation", complexity: "O(1)", difficulty: "Difícil", color: "fuchsia" },
      { id: "tree-traversal", name: "Tree Traversal", complexity: "O(n)", difficulty: "Fácil", color: "sky" },
    ],
  };

  const features = [
    {
      icon: Play,
      title: "Visualização em Tempo Real",
      description: "Veja cada passo do algoritmo sendo executado com animações suaves e intuitivas"
    },
    {
      icon: Settings,
      title: "Controles Personalizáveis",
      description: "Ajuste velocidade, tamanho do array e outras configurações para aprendizado otimizado"
    },
    {
      icon: Code,
      title: "Código Acompanhado",
      description: "Visualize o código-fonte enquanto o algoritmo executa, linha por linha"
    },
    {
      icon: TrendingUp,
      title: "Análise de Complexidade",
      description: "Entenda Big O, comparações e movimentações em tempo real"
    },
  ];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    toast.success(isPlaying ? "Visualização pausada" : "Executando algoritmo...");
  };

  const handleReset = () => {
    setIsPlaying(false);
    toast.info("Array regenerado aleatoriamente");
  };

  const handleExport = () => {
    toast.success("Visualização exportada como GIF");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge variant="outline" className="px-4 py-1.5">
            <Puzzle className="h-3 w-3 mr-2 inline" />
            Aprendizado Visual Interativo
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
            Visualizador de Algoritmos
          </h1>

          <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Entenda como algoritmos funcionam através de visualizações interativas, animações em tempo real e análise de complexidade detalhada.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button size="lg" className="gap-2">
              <Play className="h-5 w-5" />
              Começar Agora
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <BookOpen className="h-5 w-5" />
              Ver Tutoriais
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Visualizer */}
      <section className="container mx-auto px-4 py-12">
        <Card className="max-w-7xl mx-auto border-2 shadow-2xl">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl mb-2">Visualização Interativa</CardTitle>
                <CardDescription>Escolha um algoritmo e veja-o em ação</CardDescription>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={isPlaying ? "destructive" : "default"}
                  size="sm"
                  onClick={handlePlayPause}
                  className="gap-2"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? "Pausar" : "Executar"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleReset} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Reiniciar
                </Button>
                <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
                  <Download className="h-4 w-4" />
                  Exportar
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Compartilhar
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8">
            <Tabs defaultValue="sorting" className="space-y-6">
              <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto">
                <TabsTrigger value="sorting">Ordenação</TabsTrigger>
                <TabsTrigger value="searching">Busca</TabsTrigger>
                <TabsTrigger value="graph">Grafos</TabsTrigger>
                <TabsTrigger value="trees">Árvores</TabsTrigger>
              </TabsList>

              {Object.entries(algorithms).map(([category, algs]) => (
                <TabsContent key={category} value={category} className="space-y-6">
                  {/* Algorithm Selection */}
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {algs.map((alg) => (
                      <Card
                        key={alg.id}
                        className={`cursor-pointer transition-all hover:scale-105 ${
                          selectedAlgorithm === alg.id
                            ? `ring-2 ring-${alg.color}-500 border-${alg.color}-500/50`
                            : 'hover:border-primary/40'
                        }`}
                        onClick={() => {
                          setSelectedAlgorithm(alg.id);
                          toast.info(`Selecionado: ${alg.name}`);
                        }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-sm">{alg.name}</h4>
                            <Badge
                              variant={
                                alg.difficulty === "Fácil"
                                  ? "secondary"
                                  : alg.difficulty === "Médio"
                                  ? "default"
                                  : "destructive"
                              }
                              className="text-xs"
                            >
                              {alg.difficulty}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground font-mono">{alg.complexity}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Visualization Canvas */}
                  <Card className="bg-gradient-to-br from-muted/30 to-muted/10 border-2 border-dashed">
                    <CardContent className="p-12">
                      <div className="flex items-end justify-center gap-1 h-64">
                        {Array.from({ length: arraySize }).map((_, i) => {
                          const height = Math.random() * 100;
                          return (
                            <div
                              key={i}
                              className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t transition-all duration-300 hover:opacity-80 cursor-pointer animate-in fade-in"
                              style={{
                                height: `${height}%`,
                                animationDelay: `${i * 20}ms`,
                              }}
                              title={`Valor: ${Math.round(height)}`}
                            />
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Controls */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6 space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-sm font-medium">Velocidade</label>
                            <Badge variant="outline">{speed[0]}%</Badge>
                          </div>
                          <Slider
                            value={speed}
                            onValueChange={setSpeed}
                            min={10}
                            max={100}
                            step={10}
                            className="w-full"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Tamanho do Array</label>
                          <Select value={arraySize.toString()} onValueChange={(v) => setArraySize(Number(v))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10">10 elementos</SelectItem>
                              <SelectItem value="20">20 elementos</SelectItem>
                              <SelectItem value="50">50 elementos</SelectItem>
                              <SelectItem value="100">100 elementos</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <h4 className="font-semibold mb-4 flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-primary" />
                          Estatísticas em Tempo Real
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Comparações:</span>
                            <span className="font-mono font-semibold">0</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Trocas:</span>
                            <span className="font-mono font-semibold">0</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tempo decorrido:</span>
                            <span className="font-mono font-semibold">0.00s</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Complexidade:</span>
                            <Badge variant="secondary" className="font-mono">O(n²)</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Code View */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        Código do Algoritmo
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                        <code className="language-javascript">{`function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Troca elementos
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </section>

      {/* Info Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Como Funciona?</h2>
            <p className="text-muted-foreground dark:text-gray-300">
              Aprenda algoritmos de forma visual e interativa
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Escolha o Algoritmo",
                description: "Selecione entre dezenas de algoritmos de ordenação, busca, grafos e árvores",
              },
              {
                step: "2",
                title: "Configure os Parâmetros",
                description: "Ajuste velocidade, tamanho do array e outras configurações personalizadas",
              },
              {
                step: "3",
                title: "Visualize e Aprenda",
                description: "Assista a execução passo a passo enquanto analisa complexidade e código",
              },
            ].map((item) => (
              <Card key={item.step} className="text-center border-primary/20">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
