import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code, Sparkles, Download, Star, Zap, CheckCircle2, TrendingUp, Users, ExternalLink, Terminal, FileCode, Braces, Play, ChevronRight, Clock, BarChart3, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const VscodeExtension = () => {
  const [activeCodeExample, setActiveCodeExample] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showComplexity, setShowComplexity] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  useEffect(() => {
    document.title = "Extensão VS Code — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Extensão VS Code do AlgoMaster para análise de complexidade de algoritmos. Já são 693+ downloads!");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  // Code examples for different languages
  const codeExamples = [
    {
      language: 'javascript',
      name: 'JavaScript',
      icon: FileCode,
      code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
      complexity: 'O(log n)',
      complexityType: 'good',
      analysis: {
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        loops: 1,
        recursion: false,
        performance: 'Excelente'
      }
    },
    {
      language: 'python',
      name: 'Python',
      icon: Code,
      code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      complexity: 'O(n²)',
      complexityType: 'warning',
      analysis: {
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        loops: 2,
        recursion: false,
        performance: 'Pode ser otimizado'
      }
    },
    {
      language: 'typescript',
      name: 'TypeScript',
      icon: FileCode,
      code: `function fibonacci(n: number): number {
  if (n <= 1) return n;

  const dp: number[] = new Array(n + 1);
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}`,
      complexity: 'O(n)',
      complexityType: 'good',
      analysis: {
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        loops: 1,
        recursion: false,
        performance: 'Ótimo'
      }
    }
  ];

  const currentExample = codeExamples[activeCodeExample];

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setShowComplexity(false);

    setTimeout(() => {
      setIsAnalyzing(false);
      setShowComplexity(true);
      toast.success("Análise de complexidade concluída!");
    }, 1500);
  };

  const handleLanguageChange = (index: number) => {
    setActiveCodeExample(index);
    setShowComplexity(false);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    document.title = "Extensão VS Code — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Extensão VS Code do AlgoMaster para análise de complexidade de algoritmos. Já são 693+ downloads!");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  const features = [
    {
      icon: Zap,
      title: "Análise Automática",
      description: "Identifica automaticamente a complexidade do seu código em tempo real enquanto você programa."
    },
    {
      icon: Code,
      title: "Suporte Multi-linguagem",
      description: "Funciona com JavaScript, TypeScript, Python, Java, C++ e outras linguagens populares."
    },
    {
      icon: TrendingUp,
      title: "Sugestões de Otimização",
      description: "Receba dicas e sugestões para melhorar a performance do seu algoritmo."
    },
    {
      icon: CheckCircle2,
      title: "Integração Perfeita",
      description: "Funciona nativamente no VS Code sem necessidade de configuração complexa."
    }
  ];

  const benefits = [
    "Análise de complexidade em tempo real",
    "Feedback visual direto no editor",
    "Identificação de Big O Notation",
    "Sugestões de otimização",
    "Detecção de loops aninhados",
    "Análise de recursão",
    "Relatórios detalhados",
    "Atualizações automáticas"
  ];

  const stats = [
    { label: "Downloads", value: "693+", icon: Download },
    { label: "Avaliação", value: "4.8⭐", icon: Star },
    { label: "Usuários Ativos", value: "500+", icon: Users },
    { label: "Atualizações", value: "12+", icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-in fade-in slide-in-from-top duration-700">
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span className="text-sm font-medium">Extensão VS Code</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-top duration-700" style={{ animationDelay: '100ms' }}>
            Algorithm Complexity Analyzer Pro
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-top duration-700" style={{ animationDelay: '200ms' }}>
            Extensão profissional para Visual Studio Code que analisa automaticamente a complexidade
            dos seus algoritmos. Já são mais de 693 downloads!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-top duration-700" style={{ animationDelay: '300ms' }}>
            <a
              href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="gap-2 hover:scale-105 transition-transform shadow-lg hover:shadow-xl">
                <Download className="h-5 w-5" />
                Instalar no VS Code
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
            <Link to="/sobre">
              <Button size="lg" variant="outline" className="gap-2 hover:scale-105 transition-transform">
                Saiba Mais
              </Button>
            </Link>
          </div>

          {/* Floating Code Snippets Animation */}
          <div className="mt-16 relative h-20 opacity-30">
            <div className="absolute left-0 top-0 animate-float text-xs font-mono text-primary">
              O(log n)
            </div>
            <div className="absolute left-1/4 top-0 animate-float text-xs font-mono text-accent" style={{ animationDelay: '0.5s' }}>
              function()
            </div>
            <div className="absolute left-1/2 top-0 animate-float text-xs font-mono text-primary" style={{ animationDelay: '1s' }}>
              O(n)
            </div>
            <div className="absolute left-3/4 top-0 animate-float text-xs font-mono text-accent" style={{ animationDelay: '1.5s' }}>
              for loop
            </div>
            <div className="absolute right-0 top-0 animate-float text-xs font-mono text-primary" style={{ animationDelay: '2s' }}>
              O(1)
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:scale-105 group animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-primary mb-1 group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-in fade-in slide-in-from-bottom duration-700">Recursos Principais</h2>
          <p className="text-muted-foreground text-lg animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '100ms' }}>Tudo que você precisa para analisar seus algoritmos</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:scale-105 hover:-translate-y-2 group animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="text-center">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100" />
                  <feature.icon className="h-12 w-12 text-primary mx-auto relative group-hover:scale-110 transition-transform" />
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
            <p className="text-muted-foreground text-lg">Simples e eficiente</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-accent/20 text-center">
              <CardContent className="pt-8">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="font-semibold text-lg mb-2">Instale a Extensão</h3>
                <p className="text-sm text-muted-foreground">
                  Baixe diretamente do Marketplace do VS Code
                </p>
              </CardContent>
            </Card>
            <Card className="border-accent/20 text-center">
              <CardContent className="pt-8">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="font-semibold text-lg mb-2">Escreva Seu Código</h3>
                <p className="text-sm text-muted-foreground">
                  Continue programando normalmente
                </p>
              </CardContent>
            </Card>
            <Card className="border-accent/20 text-center">
              <CardContent className="pt-8">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="font-semibold text-lg mb-2">Receba Análises</h3>
                <p className="text-sm text-muted-foreground">
                  Veja a complexidade em tempo real
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O Que Você Ganha</h2>
            <p className="text-muted-foreground text-lg">Funcionalidades completas</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-secondary/30 p-4 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-base">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive VSCode Editor Mockup */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experimente a Extensão
          </h2>
          <p className="text-muted-foreground text-lg">
            Veja como funciona em tempo real
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* VSCode Window Frame */}
          <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-800">
            {/* VSCode Title Bar */}
            <div className="bg-[#323233] px-4 py-2 flex items-center justify-between border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <FileCode className="h-4 w-4" />
                  <span>algorithm.{currentExample.language === 'python' ? 'py' : currentExample.language === 'typescript' ? 'ts' : 'js'}</span>
                </div>
              </div>
              <div className="text-xs text-gray-400">Visual Studio Code</div>
            </div>

            {/* VSCode Menu Bar */}
            <div className="bg-[#2d2d30] px-4 py-1.5 flex items-center gap-4 text-sm text-gray-300 border-b border-gray-800">
              <span className="hover:text-white cursor-pointer">Arquivo</span>
              <span className="hover:text-white cursor-pointer">Editar</span>
              <span className="hover:text-white cursor-pointer">Seleção</span>
              <span className="hover:text-white cursor-pointer">Visualizar</span>
              <span className="text-primary font-medium">AlgoMaster</span>
            </div>

            <div className="flex">
              {/* VSCode Sidebar */}
              <div className="w-12 bg-[#333333] border-r border-gray-800 flex flex-col items-center py-4 gap-4">
                <FileCode className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
                <Braces className="h-6 w-6 text-primary cursor-pointer" />
                <BarChart3 className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
                <Terminal className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
              </div>

              {/* Main Content Area */}
              <div className="flex-1">
                {/* Language Tabs */}
                <div className="bg-[#2d2d30] border-b border-gray-800 flex gap-1 px-2">
                  {codeExamples.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => handleLanguageChange(index)}
                      className={`px-4 py-2 text-sm flex items-center gap-2 border-t-2 transition-all ${
                        activeCodeExample === index
                          ? 'bg-[#1e1e1e] text-white border-primary'
                          : 'bg-transparent text-gray-400 hover:text-white border-transparent'
                      }`}
                    >
                      <example.icon className="h-4 w-4" />
                      {example.name}
                    </button>
                  ))}
                </div>

                {/* Code Editor */}
                <div className="bg-[#1e1e1e] p-6 font-mono text-sm min-h-[400px] relative">
                  {/* Line Numbers */}
                  <div className="flex gap-4">
                    <div className="text-gray-600 select-none">
                      {currentExample.code.split('\n').map((_, i) => (
                        <div key={i} className="leading-6">{i + 1}</div>
                      ))}
                    </div>

                    {/* Code Content */}
                    <div className="flex-1">
                      <pre className="text-gray-300 leading-6">
                        <code className="language-javascript">
                          {currentExample.code.split('\n').map((line, i) => (
                            <div key={i} className="hover:bg-white/5 transition-colors px-2 -mx-2 rounded">
                              {line.split(/(\bfunction\b|\blet\b|\bconst\b|\bif\b|\belse\b|\breturn\b|\bwhile\b|\bfor\b|\bdef\b|\bin\b|\brange\b|\bnumber\b|\bstring\b)/).map((part, j) => {
                                if (['function', 'let', 'const', 'if', 'else', 'return', 'while', 'for', 'def', 'in', 'range', 'number', 'string'].includes(part)) {
                                  return <span key={j} className="text-purple-400">{part}</span>;
                                }
                                if (part.match(/\d+/)) {
                                  return <span key={j} className="text-green-400">{part}</span>;
                                }
                                if (part.match(/['"]/)) {
                                  return <span key={j} className="text-orange-400">{part}</span>;
                                }
                                return <span key={j}>{part}</span>;
                              })}
                            </div>
                          ))}
                        </code>
                      </pre>
                    </div>
                  </div>

                  {/* Analysis Button */}
                  <div className="absolute top-4 right-4">
                    <Button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                      className="gap-2 bg-primary hover:bg-primary/90"
                    >
                      {isAnalyzing ? (
                        <>
                          <Clock className="h-4 w-4 animate-spin" />
                          Analisando...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" />
                          Analisar Complexidade
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Analysis Results Panel */}
                {showComplexity && (
                  <div className="bg-[#252526] border-t border-gray-800 p-6 animate-in slide-in-from-bottom duration-500">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${
                        currentExample.complexityType === 'good'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        <BarChart3 className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-white font-semibold text-lg">Análise de Complexidade</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            currentExample.complexityType === 'good'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {currentExample.complexity}
                          </span>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                            <div className="text-gray-400 text-sm mb-1">Tempo</div>
                            <div className="text-white font-medium">{currentExample.analysis.timeComplexity}</div>
                          </div>
                          <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                            <div className="text-gray-400 text-sm mb-1">Espaço</div>
                            <div className="text-white font-medium">{currentExample.analysis.spaceComplexity}</div>
                          </div>
                          <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                            <div className="text-gray-400 text-sm mb-1">Performance</div>
                            <div className="text-white font-medium">{currentExample.analysis.performance}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>{currentExample.analysis.loops} Loop{currentExample.analysis.loops > 1 ? 's' : ''}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {currentExample.analysis.recursion ? (
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                            ) : (
                              <div className="h-4 w-4 rounded-full border-2 border-gray-600" />
                            )}
                            <span>Recursão</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Status Bar */}
                <div className="bg-primary px-4 py-1.5 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-2">
                      <Braces className="h-3 w-3" />
                      AlgoMaster Extension v2.1.0
                    </span>
                    <span className="text-white/70">•</span>
                    <span className="text-white/70">Análise Ativa</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-white/70">{currentExample.name}</span>
                    <span className="text-white/70">UTF-8</span>
                    <span className="text-white/70">Ln {currentExample.code.split('\n').length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Tip */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <AlertCircle className="h-4 w-4" />
            <span>Experimente trocar entre as linguagens para ver diferentes análises</span>
          </div>
        </div>
      </section>

      {/* Installation Instructions */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-2xl">Como Instalar</CardTitle>
              <CardDescription className="text-base">Duas maneiras fáceis de instalar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">1</span>
                  Via Marketplace (Recomendado)
                </h3>
                <p className="text-muted-foreground mb-2">
                  Acesse o link abaixo e clique em "Install":
                </p>
                <a
                  href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-2"
                >
                  marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">2</span>
                  Via VS Code
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>Abra o VS Code</li>
                  <li>Pressione Ctrl+Shift+X (ou Cmd+Shift+X no Mac)</li>
                  <li>Pesquise por "Algorithm Complexity Analyzer Pro"</li>
                  <li>Clique em "Install"</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <Code className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Melhore Seus Algoritmos Agora
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Junte-se a mais de 693 desenvolvedores que já usam o Algorithm Complexity Analyzer Pro
              para escrever código mais eficiente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="secondary" className="gap-2">
                  <Download className="h-5 w-5" />
                  Instalar Extensão
                </Button>
              </a>
              <Link to="/big-o">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Aprender Big O
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default VscodeExtension;
