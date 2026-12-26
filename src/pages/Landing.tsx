import { Button } from "@/components/ui/button";
import FeedbackWidget from "@/components/FeedbackWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, TrendingUp, Users, Award, BookOpen, Sparkles, ChevronRight, Check, Zap, Target, Rocket, Clock, BarChart3, Trophy, Star, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { AlgorithmVisualization } from "@/components/AlgorithmVisualization";
import { useState, useEffect } from "react";

const Landing = () => {
  const { user } = useAuth();
  const [animatedStats, setAnimatedStats] = useState({ students: 0, exercises: 0, topics: 0 });

  useEffect(() => {
    const targets = { students: 10000, exercises: 500, topics: 50 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      students: targets.students / steps,
      exercises: targets.exercises / steps,
      topics: targets.topics / steps,
    };

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setAnimatedStats({
          students: Math.floor(increment.students * currentStep),
          exercises: Math.floor(increment.exercises * currentStep),
          topics: Math.floor(increment.topics * currentStep),
        });
      } else {
        clearInterval(interval);
        setAnimatedStats(targets);
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Navbar is provided globally */}

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Conteúdo do Hero */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Plataforma Educacional de Algoritmos</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Domine Algoritmos e Complexidade Computacional
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Aprenda desde Big O Notation até algoritmos avançados de grafos. Pratique com exercícios reais e acompanhe seu progresso em tempo real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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

          {/* Visualização de Algoritmos */}
          <div className="flex justify-center lg:justify-end">
            <AlgorithmVisualization />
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

      {/* Video Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Entenda a Complexidade de Algoritmos
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Aprenda como analisar e comparar a eficiência de diferentes algoritmos através da notação Big O e complexidade computacional
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Video */}
            <div className="relative w-full">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/FR44uWofQ7o"
                  title="Complexidade de Algoritmos"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-6">
              <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">O que é Complexidade de Algoritmos?</CardTitle>
                      <CardDescription className="mt-2">
                        A complexidade de algoritmos mede a eficiência de um algoritmo em termos de tempo de execução e uso de memória à medida que o tamanho da entrada aumenta.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Por que é Importante?</CardTitle>
                      <CardDescription className="mt-2">
                        Entender complexidade permite escolher o algoritmo mais eficiente para cada problema, otimizar código e prever o comportamento de sistemas em escala.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Code className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Big O Notation</CardTitle>
                      <CardDescription className="mt-2">
                        A notação Big O expressa o limite superior do tempo de execução de um algoritmo, descrevendo como ele se comporta com entradas grandes: O(1), O(log n), O(n), O(n²), etc.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Big Tech Preparation Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <Building2 className="h-4 w-4" />
              <span className="text-sm font-medium">Preparação para Big Tech</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Conquiste sua vaga na <span className="text-accent">Big Tech</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Empresas como Google, Amazon, Meta, Apple e Microsoft exigem domínio profundo de algoritmos e estruturas de dados. Prepare-se com o conteúdo certo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-4xl font-bold text-primary">{animatedStats.students.toLocaleString()}+</CardTitle>
                <CardDescription className="text-base">Estudantes Preparados</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                  <Code className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-4xl font-bold text-accent">{animatedStats.exercises}+</CardTitle>
                <CardDescription className="text-base">Exercícios Práticos</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-4xl font-bold text-primary">{animatedStats.topics}+</CardTitle>
                <CardDescription className="text-base">Tópicos Avançados</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                  <Trophy className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-4xl font-bold text-accent">95%</CardTitle>
                <CardDescription className="text-base">Taxa de Aprovação</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-primary/20 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">Domine o Básico</CardTitle>
                    <CardDescription>
                      Arrays, Strings, HashMaps, Stacks, Queues. Fundamentos essenciais que aparecem em 80% das entrevistas técnicas.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">Otimize Soluções</CardTitle>
                    <CardDescription>
                      Aprenda a analisar complexidade de tempo e espaço. Transforme soluções O(n²) em O(n log n) ou O(n).
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Rocket className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">Tópicos Avançados</CardTitle>
                    <CardDescription>
                      Grafos, Programação Dinâmica, Árvores Binárias, Backtracking. O diferencial para níveis Senior e Staff.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Complexity Comparison Section */}
      <section className="container mx-auto px-4 py-20 bg-secondary/20 rounded-3xl my-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Entenda a Importância da Complexidade</h2>
            <p className="text-muted-foreground text-lg">Veja como diferentes complexidades impactam o desempenho real</p>
          </div>

          <div className="bg-background rounded-2xl p-8 shadow-lg border border-primary/10">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-primary/20">
                    <th className="text-left py-4 px-4 font-semibold">Complexidade</th>
                    <th className="text-center py-4 px-4 font-semibold">n=10</th>
                    <th className="text-center py-4 px-4 font-semibold">n=100</th>
                    <th className="text-center py-4 px-4 font-semibold">n=1,000</th>
                    <th className="text-center py-4 px-4 font-semibold">n=10,000</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-green-600">O(1)</td>
                    <td className="text-center py-3 px-4">1</td>
                    <td className="text-center py-3 px-4">1</td>
                    <td className="text-center py-3 px-4">1</td>
                    <td className="text-center py-3 px-4">1</td>
                  </tr>
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-blue-600">O(log n)</td>
                    <td className="text-center py-3 px-4">3</td>
                    <td className="text-center py-3 px-4">7</td>
                    <td className="text-center py-3 px-4">10</td>
                    <td className="text-center py-3 px-4">13</td>
                  </tr>
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-purple-600">O(n)</td>
                    <td className="text-center py-3 px-4">10</td>
                    <td className="text-center py-3 px-4">100</td>
                    <td className="text-center py-3 px-4">1,000</td>
                    <td className="text-center py-3 px-4">10,000</td>
                  </tr>
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-orange-600">O(n log n)</td>
                    <td className="text-center py-3 px-4">30</td>
                    <td className="text-center py-3 px-4">664</td>
                    <td className="text-center py-3 px-4">9,966</td>
                    <td className="text-center py-3 px-4">132,877</td>
                  </tr>
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-red-600">O(n²)</td>
                    <td className="text-center py-3 px-4">100</td>
                    <td className="text-center py-3 px-4">10,000</td>
                    <td className="text-center py-3 px-4">1,000,000</td>
                    <td className="text-center py-3 px-4 text-red-600 font-bold">100,000,000</td>
                  </tr>
                  <tr className="border-b border-secondary hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-red-700">O(2ⁿ)</td>
                    <td className="text-center py-3 px-4">1,024</td>
                    <td className="text-center py-3 px-4 text-red-600 font-bold">1.27×10³⁰</td>
                    <td className="text-center py-3 px-4 text-red-600 font-bold">∞</td>
                    <td className="text-center py-3 px-4 text-red-600 font-bold">∞</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground">
                <strong className="text-accent">💡 Dica:</strong> Em entrevistas da Big Tech, otimizar um algoritmo de O(n²) para O(n log n) pode ser a diferença entre aprovação e reprovação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Seu Roadmap para o Sucesso</h2>
            <p className="text-muted-foreground text-lg">Siga este caminho estruturado para dominar algoritmos</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-green-500 hover:shadow-xl transition-all">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                  <CardTitle className="text-lg">Fundamentos</CardTitle>
                </div>
                <CardDescription className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Big O Notation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Arrays & Strings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Hash Tables</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Two Pointers</span>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-blue-500 hover:shadow-xl transition-all">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                  <CardTitle className="text-lg">Intermediário</CardTitle>
                </div>
                <CardDescription className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Sorting & Searching</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Stacks & Queues</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Linked Lists</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Recursão</span>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-orange-500 hover:shadow-xl transition-all">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                  <CardTitle className="text-lg">Avançado</CardTitle>
                </div>
                <CardDescription className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Binary Trees & BST</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Heaps & Priority Queues</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Grafos (DFS/BFS)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Tries</span>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-red-500 hover:shadow-xl transition-all">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                  <CardTitle className="text-lg">Expert</CardTitle>
                </div>
                <CardDescription className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Programação Dinâmica</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Backtracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Algoritmos Gulosos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Grafos Avançados</span>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-primary/20 inline-block">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Clock className="h-12 w-12 text-primary" />
                  <div className="text-left">
                    <h3 className="font-bold text-xl mb-1">Tempo Médio de Preparação</h3>
                    <p className="text-muted-foreground">3-6 meses de estudo consistente para dominar todos os níveis</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Interview Patterns */}
      <section className="container mx-auto px-4 py-20 bg-secondary/20 rounded-3xl my-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Padrões Mais Cobrados em Entrevistas</h2>
            <p className="text-muted-foreground text-lg">Domine estes padrões e resolva 90% dos problemas</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Sliding Window", complexity: "O(n)", usage: "Substrings, Subarrays", companies: "Amazon, Microsoft" },
              { name: "Two Pointers", complexity: "O(n)", usage: "Arrays ordenados, Palindromes", companies: "Google, Facebook" },
              { name: "Fast & Slow Pointers", complexity: "O(n)", usage: "Linked Lists, Ciclos", companies: "Apple, Netflix" },
              { name: "Merge Intervals", complexity: "O(n log n)", usage: "Calendários, Scheduling", companies: "Uber, Airbnb" },
              { name: "Cyclic Sort", complexity: "O(n)", usage: "Arrays [1..n]", companies: "Amazon, Google" },
              { name: "Binary Search", complexity: "O(log n)", usage: "Arrays ordenados", companies: "Todas Big Tech" },
              { name: "Top K Elements", complexity: "O(n log k)", usage: "Heaps, Priority Queue", companies: "Google, Amazon" },
              { name: "BFS/DFS", complexity: "O(V+E)", usage: "Grafos, Árvores", companies: "Facebook, LinkedIn" },
              { name: "Dynamic Programming", complexity: "Variável", usage: "Otimização", companies: "Google, Microsoft" },
            ].map((pattern, idx) => (
              <Card key={idx} className="border-primary/20 hover:border-accent/40 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{pattern.name}</CardTitle>
                    <Star className="h-5 w-5 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-mono text-primary">{pattern.complexity}</span>
                    </div>
                    <CardDescription className="text-sm">
                      <strong>Uso:</strong> {pattern.usage}
                    </CardDescription>
                    <CardDescription className="text-xs text-accent">
                      <strong>Empresas:</strong> {pattern.companies}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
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

      {/* Study Tips Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Dicas de Ouro</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Estratégias Comprovadas de Estudo</h2>
            <p className="text-muted-foreground text-lg">Maximize seu aprendizado com técnicas usadas por aprovados</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-primary/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary to-primary/50 rounded-xl">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-3">Técnica Pomodoro para Código</CardTitle>
                    <CardDescription className="text-base space-y-2">
                      <p>• 25 min focado em 1 problema específico</p>
                      <p>• 5 min de pausa para revisar a solução</p>
                      <p>• A cada 4 ciclos, 15-30 min analisando complexidade</p>
                      <p className="text-primary font-semibold mt-3">📈 Resultado: 3x mais retenção</p>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-accent to-accent/50 rounded-xl">
                    <Code className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-3">Método PREP para Entrevistas</CardTitle>
                    <CardDescription className="text-base space-y-2">
                      <p><strong>P</strong>roblema: Entenda antes de codificar</p>
                      <p><strong>R</strong>eflita: Pense em edge cases</p>
                      <p><strong>E</strong>xecute: Implemente com clareza</p>
                      <p><strong>P</strong>erformance: Analise e otimize</p>
                      <p className="text-accent font-semibold mt-3">🎯 Aprovação em 85% dos casos</p>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-3">Repetição Espaçada</CardTitle>
                    <CardDescription className="text-base space-y-2">
                      <p>• Dia 1: Aprenda o conceito</p>
                      <p>• Dia 3: Revise e faça 2-3 exercícios</p>
                      <p>• Dia 7: Resolva variações do problema</p>
                      <p>• Dia 30: Teste em simulado de entrevista</p>
                      <p className="text-blue-500 font-semibold mt-3">🧠 Retenção de longo prazo garantida</p>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-3">Prática Deliberada</CardTitle>
                    <CardDescription className="text-base space-y-2">
                      <p>• Identifique sua fraqueza (ex: DP, Grafos)</p>
                      <p>• Resolva 10-15 problemas desse tipo</p>
                      <p>• Analise soluções de outros developers</p>
                      <p>• Reimplemente sem olhar a resposta</p>
                      <p className="text-orange-500 font-semibold mt-3">💪 Domine qualquer tópico em 2 semanas</p>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Before vs After Section */}
      <section className="container mx-auto px-4 py-20 bg-gradient-to-b from-secondary/30 to-background rounded-3xl my-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Transforme sua Carreira</h2>
            <p className="text-muted-foreground text-lg">Veja o impacto real do domínio de algoritmos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader>
                <div className="text-center mb-4">
                  <div className="inline-block px-4 py-2 bg-red-500/20 rounded-full">
                    <span className="text-red-600 font-bold">❌ ANTES</span>
                  </div>
                </div>
                <CardTitle className="text-2xl text-center mb-6">Sem Preparação</CardTitle>
                <CardDescription className="space-y-4 text-base">
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg">
                    <div className="text-red-500 text-xl mt-1">😰</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Nervosismo em Entrevistas</p>
                      <p className="text-sm">Trava ao ver um problema de grafos ou DP</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg">
                    <div className="text-red-500 text-xl mt-1">🐌</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Soluções Ineficientes</p>
                      <p className="text-sm">Resolve em O(n³) quando poderia ser O(n)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg">
                    <div className="text-red-500 text-xl mt-1">❓</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Falta de Fundamentos</p>
                      <p className="text-sm">Não consegue explicar por que escolheu determinada estrutura</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg">
                    <div className="text-red-500 text-xl mt-1">💼</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Oportunidades Limitadas</p>
                      <p className="text-sm">Rejeitado em processos de Big Tech</p>
                    </div>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            {/* After */}
            <Card className="border-green-500/30 bg-green-500/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-transparent rounded-bl-full"></div>
              <CardHeader>
                <div className="text-center mb-4">
                  <div className="inline-block px-4 py-2 bg-green-500/20 rounded-full">
                    <span className="text-green-600 font-bold">✅ DEPOIS</span>
                  </div>
                </div>
                <CardTitle className="text-2xl text-center mb-6">Com AlgoMaster</CardTitle>
                <CardDescription className="space-y-4 text-base">
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border border-green-500/20">
                    <div className="text-green-500 text-xl mt-1">😎</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Confiança Total</p>
                      <p className="text-sm">Identifica padrões rapidamente e resolve com segurança</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border border-green-500/20">
                    <div className="text-green-500 text-xl mt-1">⚡</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Otimização Automática</p>
                      <p className="text-sm">Pensa em complexidade desde o início</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border border-green-500/20">
                    <div className="text-green-500 text-xl mt-1">🎓</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Domínio Completo</p>
                      <p className="text-sm">Explica trade-offs e justifica decisões tecnicamente</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border border-green-500/20">
                    <div className="text-green-500 text-xl mt-1">🚀</div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Ofertas de Big Tech</p>
                      <p className="text-sm">Aprovado em Google, Meta, Amazon</p>
                    </div>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Weekly Challenges Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <Trophy className="h-4 w-4" />
              <span className="text-sm font-medium">Desafie-se</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Desafios Progressivos</h2>
            <p className="text-muted-foreground text-lg">Evolua do básico ao avançado com metas semanais</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-green-500 hover:shadow-xl transition-all hover:-translate-y-2">
              <CardHeader>
                <div className="text-center mb-3">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-3">
                    <span className="text-3xl">📚</span>
                  </div>
                  <CardTitle className="text-lg mb-2">Semana 1-2</CardTitle>
                  <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full">
                    <span className="text-green-600 text-xs font-bold">BÁSICO</span>
                  </div>
                </div>
                <CardDescription className="space-y-2 text-sm">
                  <p>✓ 20 problemas de Arrays</p>
                  <p>✓ 15 problemas de Strings</p>
                  <p>✓ 10 problemas de Hash Tables</p>
                  <p className="text-green-600 font-semibold pt-2">Meta: 100% de acertos</p>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-blue-500 hover:shadow-xl transition-all hover:-translate-y-2">
              <CardHeader>
                <div className="text-center mb-3">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 mb-3">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <CardTitle className="text-lg mb-2">Semana 3-6</CardTitle>
                  <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full">
                    <span className="text-blue-600 text-xs font-bold">INTERMEDIÁRIO</span>
                  </div>
                </div>
                <CardDescription className="space-y-2 text-sm">
                  <p>✓ 25 problemas de Sorting</p>
                  <p>✓ 20 problemas de Binary Search</p>
                  <p>✓ 15 problemas de Two Pointers</p>
                  <p className="text-blue-600 font-semibold pt-2">Meta: Otimizar complexidade</p>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-orange-500 hover:shadow-xl transition-all hover:-translate-y-2">
              <CardHeader>
                <div className="text-center mb-3">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-500/10 mb-3">
                    <span className="text-3xl">🔥</span>
                  </div>
                  <CardTitle className="text-lg mb-2">Semana 7-12</CardTitle>
                  <div className="inline-block px-3 py-1 bg-orange-500/20 rounded-full">
                    <span className="text-orange-600 text-xs font-bold">AVANÇADO</span>
                  </div>
                </div>
                <CardDescription className="space-y-2 text-sm">
                  <p>✓ 30 problemas de Trees</p>
                  <p>✓ 25 problemas de Graphs</p>
                  <p>✓ 20 problemas de Heaps</p>
                  <p className="text-orange-600 font-semibold pt-2">Meta: Múltiplas soluções</p>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-l-4 border-l-red-500 hover:shadow-xl transition-all hover:-translate-y-2">
              <CardHeader>
                <div className="text-center mb-3">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-3">
                    <span className="text-3xl">👑</span>
                  </div>
                  <CardTitle className="text-lg mb-2">Semana 13+</CardTitle>
                  <div className="inline-block px-3 py-1 bg-red-500/20 rounded-full">
                    <span className="text-red-600 text-xs font-bold">EXPERT</span>
                  </div>
                </div>
                <CardDescription className="space-y-2 text-sm">
                  <p>✓ 40 problemas de DP</p>
                  <p>✓ 30 problemas de Backtracking</p>
                  <p>✓ Mock Interviews semanais</p>
                  <p className="text-red-600 font-semibold pt-2">Meta: Entrevista real</p>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-10 text-center">
            <Card className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-primary/20 inline-block">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <BarChart3 className="h-10 w-10 text-accent" />
                  <div className="text-left">
                    <h3 className="font-bold text-lg mb-1">Acompanhe seu Progresso</h3>
                    <p className="text-sm text-muted-foreground">Dashboard completo com gráficos de evolução e badges de conquistas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-20 bg-secondary/20 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-muted-foreground text-lg">Tire suas dúvidas sobre a plataforma</p>
          </div>

          <div className="space-y-4">
            <Card className="border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">❓</span>
                  <span>Quanto tempo leva para estar pronto para entrevistas Big Tech?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Com dedicação de 2-3 horas diárias, a maioria dos estudantes está preparada em 3-6 meses.
                  Se você já tem experiência com programação, pode levar 2-3 meses focando nos tópicos mais cobrados.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">💻</span>
                  <span>Preciso saber programar para começar?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Sim, é recomendado ter conhecimento básico em pelo menos uma linguagem (Python, JavaScript, Java, ou C++).
                  Se você está começando, sugerimos aprender fundamentos de programação antes de estudar algoritmos.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <span>Qual a diferença entre este curso e outros do mercado?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Nossa abordagem combina teoria com prática intensiva. Você não apenas aprende conceitos, mas resolve
                  centenas de problemas reais de entrevistas, com foco em padrões que aparecem repetidamente em Big Tech.
                  Além disso, oferecemos feedback em tempo real e dashboards de progresso.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">📊</span>
                  <span>Como sei que estou progredindo?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Nosso dashboard mostra métricas detalhadas: problemas resolvidos por categoria, taxa de acerto,
                  tempo médio de resolução, e comparação com outros estudantes. Você também ganha badges conforme
                  completa desafios e alcança marcos importantes.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">🏆</span>
                  <span>Qual a taxa de aprovação dos alunos?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Estudantes que completam 80% ou mais do conteúdo têm taxa de aprovação de 95% em pelo menos
                  uma empresa Big Tech. A chave é a consistência e prática deliberada dos padrões mais cobrados.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-all">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="text-2xl">🌟</span>
                  <span>Posso praticar mesmo sem estar procurando emprego agora?</span>
                </CardTitle>
                <CardDescription className="text-base pl-11">
                  Absolutamente! Muitos estudantes usam a plataforma para melhorar suas habilidades de resolução
                  de problemas e se tornarem desenvolvedores melhores. O conhecimento de algoritmos é valioso
                  para qualquer carreira em tecnologia, não apenas para entrevistas.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Star className="h-4 w-4" />
              <span className="text-sm font-medium">Recursos Extras</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ferramentas Complementares</h2>
            <p className="text-muted-foreground text-lg">Maximize seu aprendizado com recursos adicionais</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-primary/20 hover:shadow-xl transition-all hover:scale-105">
              <CardHeader>
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/50 mb-4">
                    <Code className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">Visualizador de Algoritmos</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Veja algoritmos em ação com animações interativas. Entenda visualmente como
                  Merge Sort, Quick Sort, DFS, BFS e outros algoritmos funcionam passo a passo.
                </CardDescription>
                <div className="pt-4">
                  <Button variant="outline" className="w-full">
                    Explorar <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-accent/20 hover:shadow-xl transition-all hover:scale-105">
              <CardHeader>
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent/50 mb-4">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">Comunidade Ativa</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Participe de discussões, tire dúvidas e compartilhe soluções com milhares de
                  estudantes. Grupos de estudo semanais e sessões de mock interviews.
                </CardDescription>
                <div className="pt-4">
                  <Button variant="outline" className="w-full">
                    Participar <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-primary/20 hover:shadow-xl transition-all hover:scale-105">
              <CardHeader>
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mb-4">
                    <BookOpen className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">Biblioteca de Padrões</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Acesso a templates de código para os 20 padrões mais comuns. Copy-paste e
                  adapte para seus problemas. Economize tempo e evite bugs.
                </CardDescription>
                <div className="pt-4">
                  <Button variant="outline" className="w-full">
                    Acessar <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Rocket className="h-12 w-12 text-primary flex-shrink-0" />
                  <div>
                    <CardTitle className="text-xl mb-3">Mock Interview Simulator</CardTitle>
                    <CardDescription className="text-base">
                      Pratique em ambiente realista com timer, whiteboard virtual e análise de performance.
                      Simule entrevistas de Google, Amazon, Meta e outras Big Tech.
                    </CardDescription>
                    <div className="mt-4 flex gap-2">
                      <div className="px-3 py-1 bg-primary/20 rounded-full text-xs font-semibold text-primary">40+ empresas</div>
                      <div className="px-3 py-1 bg-accent/20 rounded-full text-xs font-semibold text-accent">200+ cenários</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Award className="h-12 w-12 text-accent flex-shrink-0" />
                  <div>
                    <CardTitle className="text-xl mb-3">Sistema de Certificação</CardTitle>
                    <CardDescription className="text-base">
                      Ganhe certificados reconhecidos ao completar módulos. Adicione ao LinkedIn e
                      impressione recrutadores com suas conquistas comprovadas.
                    </CardDescription>
                    <div className="mt-4 flex gap-2">
                      <div className="px-3 py-1 bg-accent/20 rounded-full text-xs font-semibold text-accent">Verificável</div>
                      <div className="px-3 py-1 bg-primary/20 rounded-full text-xs font-semibold text-primary">Digital Badge</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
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
      <FeedbackWidget />
    </div>
  );
};

export default Landing;
