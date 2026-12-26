import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code, Sparkles, TrendingUp, Calculator, GitBranch, Zap, Brain, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const BigO = () => {
  useEffect(() => {
    document.title = "Big O Notation — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Guia completo sobre complexidade de algoritmos e notação Big O. Aprenda análise assintótica, teorema mestre e classes de complexidade.");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  const complexities = [
    { notation: "O(1)", name: "Constante", description: "Tempo fixo independente da entrada", color: "text-green-500" },
    { notation: "O(log n)", name: "Logarítmico", description: "Ex.: busca binária", color: "text-blue-500" },
    { notation: "O(n)", name: "Linear", description: "Proporcional ao tamanho da entrada", color: "text-yellow-500" },
    { notation: "O(n log n)", name: "Linearítmico", description: "Algoritmos eficientes de ordenação", color: "text-orange-500" },
    { notation: "O(n²)", name: "Quadrático", description: "Algoritmos ingênuos de ordenação", color: "text-red-500" },
  ];

  const topics = [
    {
      icon: Calculator,
      title: "Definições Matemáticas",
      description: "Formalmente, f(n) = O(g(n)) se existem constantes c > 0 e n₀ tais que, para todo n ≥ n₀, temos f(n) ≤ c × g(n)."
    },
    {
      icon: GitBranch,
      title: "Teorema Mestre",
      description: "Ferramenta para resolver recorrências da forma T(n) = a T(n/b) + f(n), essencial para análise de algoritmos recursivos."
    },
    {
      icon: TrendingUp,
      title: "Análise Amortizada",
      description: "Técnica para estruturas onde operações ocasionalmente custam muito, mas a média é baixa (ex.: vetor dinâmico)."
    },
    {
      icon: Brain,
      title: "Classes de Complexidade",
      description: "Entenda P, NP, co-NP, NP-completo e NP-difícil. Reduções polinomiais para provar complexidade."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Big O Notation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Complexidade e Notação Big O
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Guia completo e avançado sobre análise de complexidade de algoritmos, do básico ao avançado.
            Domine a arte de medir eficiência e otimizar seu código.
          </p>
        </div>
      </section>

      {/* Complexities Overview */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Complexidades Mais Comuns</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {complexities.map((complexity, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardContent className="pt-6 text-center">
                <code className={`text-2xl font-bold ${complexity.color}`}>{complexity.notation}</code>
                <h3 className="font-semibold mt-2">{complexity.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{complexity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Topics */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {topics.map((topic, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardHeader>
                <topic.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">{topic.title}</CardTitle>
                <CardDescription className="text-base">
                  {topic.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Detailed Content */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto prose prose-invert">
          <h2 className="text-3xl font-bold mb-8 text-center">Conteúdo Detalhado</h2>

          <Card className="mb-6 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Introdução
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Big O é uma notação que descreve o comportamento assintótico de uma função. Em algoritmos,
                usamos para medir tempo e espaço em função do tamanho da entrada n. Ela foca no termo dominante
                e ignora constantes e termos de ordem inferior.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6 border-accent/20">
            <CardHeader>
              <CardTitle>Casos do Teorema Mestre</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <strong>Caso 1:</strong> Se f(n) = O(n^c) onde c &lt; log_b a, então T(n) = Θ(n^(log_b a))
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <strong>Caso 2:</strong> Se f(n) = Θ(n^(log_b a) × (log n)^k), então T(n) = Θ(n^(log_b a) × (log n)^(k+1))
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <strong>Caso 3:</strong> Se f(n) = Ω(n^c) onde c &gt; log_b a, e f satisfaz condição de regularidade, então T(n) = Θ(f(n))
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Complexidade em Grafos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Dijkstra:</strong> O((V+E) log V) com heap</li>
                <li><strong>Bellman-Ford:</strong> O(VE)</li>
                <li><strong>Edmonds-Karp:</strong> O(VE²)</li>
                <li><strong>Dinic:</strong> O(V²E) ou O(E√V) em grafos unitários</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle>Recursos Adicionais</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>CLRS — Introduction to Algorithms</li>
                <li>Artigos sobre análise amortizada</li>
                <li>Material de cursos avançados de algoritmos</li>
                <li>Provas de lower bounds e otimalidade</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-medium">Roadmap Completo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Jornada de Aprendizado em Complexidade
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Do iniciante ao especialista: um caminho estruturado para dominar análise de algoritmos e complexidade computacional
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-12">
          {/* Nível 1: Fundamentos */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-xl shadow-lg">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Fundamentos (Básico)</h3>
                <p className="text-muted-foreground">Conceitos essenciais para começar</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 ml-16">
              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-green-500" />
                    O que é Big O?
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Notação assintótica</p>
                  <p>• Análise de tempo vs espaço</p>
                  <p>• Ignorar constantes e termos menores</p>
                  <p>• Comparação entre algoritmos</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-green-500" />
                    Complexidades Básicas
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• O(1) - Constante</p>
                  <p>• O(log n) - Logarítmica</p>
                  <p>• O(n) - Linear</p>
                  <p>• O(n²) - Quadrática</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-green-500" />
                    Exemplos Práticos
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Busca em arrays</p>
                  <p>• Loops simples e aninhados</p>
                  <p>• Acesso a elementos</p>
                  <p>• Comparação de algoritmos</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="h-5 w-5 text-green-500" />
                    Análise de Loops
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Loops únicos</p>
                  <p>• Loops aninhados</p>
                  <p>• Somatórios simples</p>
                  <p>• Contar operações</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    Notações Relacionadas
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Big Omega (Ω) - limite inferior</p>
                  <p>• Big Theta (Θ) - limite exato</p>
                  <p>• Little o e ω</p>
                  <p>• Quando usar cada uma</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/30 hover:border-green-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Gráficos de Crescimento
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Visualização de curvas</p>
                  <p>• Comparação visual</p>
                  <p>• Escala logarítmica</p>
                  <p>• Interpretação de gráficos</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Nível 2: Intermediário */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xl shadow-lg">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Intermediário</h3>
                <p className="text-muted-foreground">Análise mais profunda e algoritmos comuns</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 ml-16">
              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-blue-500" />
                    Recorrências
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Relações de recorrência</p>
                  <p>• Árvore de recursão</p>
                  <p>• Método da substituição</p>
                  <p>• Equações características</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-blue-500" />
                    Teorema Mestre
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• T(n) = aT(n/b) + f(n)</p>
                  <p>• Três casos principais</p>
                  <p>• Aplicação em Merge Sort</p>
                  <p>• Aplicação em Quick Sort</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-blue-500" />
                    Algoritmos de Ordenação
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Bubble Sort - O(n²)</p>
                  <p>• Merge Sort - O(n log n)</p>
                  <p>• Quick Sort - O(n log n) médio</p>
                  <p>• Heap Sort - O(n log n)</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    Estruturas de Dados
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Arrays e Listas - O(1) acesso</p>
                  <p>• Hash Tables - O(1) médio</p>
                  <p>• Árvores Binárias - O(log n)</p>
                  <p>• Heaps - O(log n) inserção</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-blue-500" />
                    Divisão e Conquista
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Paradigma geral</p>
                  <p>• Análise de recorrências</p>
                  <p>• Binary Search - O(log n)</p>
                  <p>• Karatsuba - multiplicação</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    Complexidade Espacial
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Pilha de recursão</p>
                  <p>• Espaço auxiliar</p>
                  <p>• In-place vs out-of-place</p>
                  <p>• Trade-offs tempo/espaço</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Nível 3: Avançado */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white font-bold text-xl shadow-lg">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-orange-600 dark:text-orange-400">Avançado</h3>
                <p className="text-muted-foreground">Técnicas sofisticadas e otimizações</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 ml-16">
              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="h-5 w-5 text-orange-500" />
                    Análise Amortizada
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Método agregado</p>
                  <p>• Método contábil</p>
                  <p>• Método potencial</p>
                  <p>• Dynamic Array doubling</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-orange-500" />
                    Programação Dinâmica
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Princípio da otimalidade</p>
                  <p>• Memoização vs Tabulação</p>
                  <p>• Fibonacci - O(n)</p>
                  <p>• Knapsack - O(nW)</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-orange-500" />
                    Algoritmos Gulosos
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Propriedade gulosa</p>
                  <p>• Prova de correção</p>
                  <p>• Huffman Coding</p>
                  <p>• Kruskal e Prim - MST</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                    Grafos - Parte 1
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• BFS/DFS - O(V + E)</p>
                  <p>• Dijkstra - O((V+E) log V)</p>
                  <p>• Bellman-Ford - O(VE)</p>
                  <p>• Floyd-Warshall - O(V³)</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-orange-500" />
                    Estruturas Avançadas
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• AVL Trees - balanceamento</p>
                  <p>• Red-Black Trees</p>
                  <p>• Segment Trees</p>
                  <p>• Fenwick Trees (BIT)</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/30 hover:border-orange-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-orange-500" />
                    String Algorithms
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• KMP - O(n + m)</p>
                  <p>• Rabin-Karp - O(n + m)</p>
                  <p>• Suffix Arrays</p>
                  <p>• Trie - O(m) busca</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Nível 4: Especialista */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 text-white font-bold text-xl shadow-lg">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">Especialista</h3>
                <p className="text-muted-foreground">Teoria computacional e tópicos de pesquisa</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 ml-16">
              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-500" />
                    Classes P e NP
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Definição formal de P e NP</p>
                  <p>• NP-Completo e NP-Difícil</p>
                  <p>• Problema P vs NP</p>
                  <p>• Reduções polinomiais</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-purple-500" />
                    Problemas NP-Completos
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• SAT e 3-SAT</p>
                  <p>• Traveling Salesman (TSP)</p>
                  <p>• Knapsack 0/1</p>
                  <p>• Vertex Cover, Clique</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5 text-purple-500" />
                    Algoritmos Aproximados
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Razão de aproximação</p>
                  <p>• Vertex Cover 2-aproximação</p>
                  <p>• TSP métrico</p>
                  <p>• Set Cover - ln(n)</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-purple-500" />
                    Lower Bounds
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Árvore de decisão</p>
                  <p>• Comparação - Ω(n log n)</p>
                  <p>• Adversário</p>
                  <p>• Teoria da informação</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-purple-500" />
                    Grafos Avançados
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Max Flow - Ford-Fulkerson</p>
                  <p>• Edmonds-Karp - O(VE²)</p>
                  <p>• Dinic - O(V²E)</p>
                  <p>• Push-Relabel - O(V³)</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-purple-500" />
                    Estruturas Persistentes
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Path copying</p>
                  <p>• Fat nodes</p>
                  <p>• Persistent Segment Trees</p>
                  <p>• Versionamento eficiente</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-500" />
                    Algoritmos Randomizados
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Las Vegas vs Monte Carlo</p>
                  <p>• QuickSort randomizado</p>
                  <p>• Hashing universal</p>
                  <p>• Análise probabilística</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-500" />
                    Tópicos de Pesquisa
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Algoritmos quânticos</p>
                  <p>• Computação paralela</p>
                  <p>• Cache-oblivious algorithms</p>
                  <p>• Streaming algorithms</p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-purple-500" />
                    Complexidade Parametrizada
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• FPT (Fixed-Parameter Tractable)</p>
                  <p>• W-hierarchy</p>
                  <p>• Kernelização</p>
                  <p>• Vertex Cover - O(2^k × n)</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Timeline Visual */}
          <div className="relative mt-16 p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl border border-primary/20">
            <h3 className="text-2xl font-bold text-center mb-8">Tempo Estimado de Estudo</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-background/50 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold text-green-500 mb-2">2-4</div>
                <div className="text-sm text-muted-foreground mb-1">semanas</div>
                <div className="text-xs font-medium">Fundamentos</div>
              </div>
              <div className="text-center p-6 bg-background/50 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold text-blue-500 mb-2">1-2</div>
                <div className="text-sm text-muted-foreground mb-1">meses</div>
                <div className="text-xs font-medium">Intermediário</div>
              </div>
              <div className="text-center p-6 bg-background/50 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold text-orange-500 mb-2">2-3</div>
                <div className="text-sm text-muted-foreground mb-1">meses</div>
                <div className="text-xs font-medium">Avançado</div>
              </div>
              <div className="text-center p-6 bg-background/50 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold text-purple-500 mb-2">3-6</div>
                <div className="text-sm text-muted-foreground mb-1">meses</div>
                <div className="text-xs font-medium">Especialista</div>
              </div>
            </div>
            <p className="text-center text-muted-foreground mt-6 text-sm">
              * Tempos aproximados. Varia com dedicação e conhecimento prévio
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <Brain className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Domine a Análise de Algoritmos
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Aprenda com exercícios práticos, exemplos reais e materiais exclusivos.
              Prepare-se para entrevistas técnicas e desafios avançados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button size="lg" variant="secondary" className="gap-2">
                  Começar Agora
                </Button>
              </Link>
              <Link to="/aulas">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Ver Aulas
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default BigO;
