import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Play, RotateCcw, History, Lightbulb, AlertCircle, CheckCircle2, TrendingUp, Clock, HardDrive, Trash2 } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

interface LineAnalysis {
  line: number;
  code: string;
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
  severity: 'good' | 'warning' | 'danger';
}

interface AnalysisResult {
  id: string;
  timestamp: Date;
  language: Language;
  code: string;
  lines: LineAnalysis[];
  overallTimeComplexity: string;
  overallSpaceComplexity: string;
  summary: string;
  optimizations: string[];
  score: number;
}

const codeTemplates: Record<Language, string> = {
  javascript: `function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr;
}`,
  python: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]

    return arr`,
  java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
  cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`
};

export const ComplexityAnalyzer = () => {
  const [language, setLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState(codeTemplates.javascript);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    // Carregar histórico do localStorage
    const savedHistory = localStorage.getItem('complexity_analysis_history');
    if (savedHistory) {
      const parsed = JSON.parse(savedHistory);
      setHistory(parsed.map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      })));
    }
  }, []);

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setCode(codeTemplates[newLang]);
    setCurrentResult(null);
  };

  const analyzeComplexity = (code: string, language: Language): AnalysisResult => {
    const lines = code.split('\n').filter(line => line.trim().length > 0);
    const lineAnalyses: LineAnalysis[] = [];

    let hasNestedLoops = false;
    let hasSingleLoop = false;
    let hasRecursion = false;
    let hasArrayOperations = false;
    let loopDepth = 0;
    let maxLoopDepth = 0;

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      let timeComplexity = 'O(1)';
      let spaceComplexity = 'O(1)';
      let explanation = 'Operação de tempo constante';
      let severity: 'good' | 'warning' | 'danger' = 'good';

      // Detectar loops
      if (trimmedLine.match(/for\s*\(|while\s*\(|for\s+\w+\s+in\s+range/)) {
        loopDepth++;
        maxLoopDepth = Math.max(maxLoopDepth, loopDepth);

        if (loopDepth === 1) {
          hasSingleLoop = true;
          timeComplexity = 'O(n)';
          explanation = 'Loop simples que itera sobre n elementos';
          severity = 'good';
        } else if (loopDepth === 2) {
          hasNestedLoops = true;
          timeComplexity = 'O(n²)';
          explanation = 'Loop aninhado - cada iteração do loop externo executa loop completo interno';
          severity = 'warning';
        } else if (loopDepth >= 3) {
          timeComplexity = 'O(n³)';
          explanation = 'Loops profundamente aninhados - complexidade cúbica ou pior';
          severity = 'danger';
        }
      }

      // Detectar fim de loop
      if (trimmedLine.match(/^\s*\}/)) {
        loopDepth = Math.max(0, loopDepth - 1);
      }

      // Detectar recursão
      const functionNameMatch = code.match(/function\s+(\w+)|def\s+(\w+)|(\w+)\s*\(/);
      if (functionNameMatch) {
        const funcName = functionNameMatch[1] || functionNameMatch[2] || functionNameMatch[3];
        if (trimmedLine.includes(funcName + '(') && !trimmedLine.startsWith('function') && !trimmedLine.startsWith('def')) {
          hasRecursion = true;
          timeComplexity = 'O(2ⁿ)';
          explanation = 'Chamada recursiva - complexidade exponencial sem memoization';
          severity = 'danger';
        }
      }

      // Detectar operações de array
      if (trimmedLine.match(/\.push\(|\.pop\(|\.shift\(|\.unshift\(|append\(|insert\(/)) {
        hasArrayOperations = true;
        if (trimmedLine.match(/\.shift\(|\.unshift\(|insert\(0/)) {
          timeComplexity = 'O(n)';
          spaceComplexity = 'O(1)';
          explanation = 'Inserção/remoção no início do array requer deslocamento de elementos';
          severity = 'warning';
        } else {
          timeComplexity = 'O(1)';
          explanation = 'Operação de array de tempo constante';
          severity = 'good';
        }
      }

      // Detectar sort
      if (trimmedLine.match(/\.sort\(|sorted\(/)) {
        timeComplexity = 'O(n log n)';
        spaceComplexity = 'O(n)';
        explanation = 'Algoritmo de ordenação - tipicamente merge sort ou quick sort';
        severity = 'good';
      }

      // Detectar alocação de arrays
      if (trimmedLine.match(/new Array|new int\[|\[\s*\]|\s*=\s*\[/)) {
        const sizeMatch = trimmedLine.match(/\[(\d+)\]|\((\d+)\)/);
        if (sizeMatch) {
          spaceComplexity = 'O(n)';
          explanation += ' | Alocação de espaço proporcional ao tamanho da entrada';
        }
      }

      // Detectar comparações e atribuições simples
      if (trimmedLine.match(/if\s*\(|return\s+|const\s+\w+\s*=|let\s+\w+\s*=|int\s+\w+\s*=/)) {
        if (!trimmedLine.includes('for') && !trimmedLine.includes('while')) {
          timeComplexity = 'O(1)';
          explanation = 'Operação de comparação ou atribuição - tempo constante';
          severity = 'good';
        }
      }

      lineAnalyses.push({
        line: index + 1,
        code: line,
        timeComplexity,
        spaceComplexity,
        explanation,
        severity
      });
    });

    // Calcular complexidade total
    let overallTime = 'O(1)';
    let overallSpace = 'O(1)';
    let score = 100;

    if (hasRecursion) {
      overallTime = 'O(2ⁿ)';
      score = 30;
    } else if (maxLoopDepth >= 3) {
      overallTime = 'O(n³)';
      score = 40;
    } else if (hasNestedLoops || maxLoopDepth >= 2) {
      overallTime = 'O(n²)';
      score = 60;
    } else if (hasSingleLoop) {
      overallTime = 'O(n log n)';
      score = 80;
    } else if (code.includes('.sort(')) {
      overallTime = 'O(n log n)';
      score = 85;
    }

    if (hasArrayOperations || code.includes('new Array') || code.includes('new int[')) {
      overallSpace = 'O(n)';
      score -= 10;
    }

    // Gerar resumo
    let summary = '';
    const optimizations: string[] = [];

    if (overallTime === 'O(2ⁿ)') {
      summary = '⚠️ Algoritmo com complexidade EXPONENCIAL - extremamente ineficiente para entradas grandes. Recursão sem memoization detectada.';
      optimizations.push('Implementar memoization ou programação dinâmica para evitar recálculos');
      optimizations.push('Considerar abordagem iterativa ao invés de recursiva');
      optimizations.push('Usar técnicas de divisão e conquista se aplicável');
    } else if (overallTime === 'O(n³)') {
      summary = '❌ Algoritmo com complexidade CÚBICA - muito ineficiente. Loops profundamente aninhados detectados.';
      optimizations.push('Reduzir níveis de aninhamento usando estruturas auxiliares');
      optimizations.push('Considerar algoritmos mais eficientes (ex: usar hash maps)');
      optimizations.push('Verificar se todos os loops são realmente necessários');
    } else if (overallTime === 'O(n²)') {
      summary = '⚠️ Algoritmo com complexidade QUADRÁTICA - pode ser lento para grandes entradas. Loops aninhados detectados.';
      optimizations.push('Se possível, use algoritmos O(n log n) como merge sort ou quick sort');
      optimizations.push('Considere usar estruturas de dados mais eficientes (hash maps, heaps)');
      optimizations.push('Verifique se pode quebrar loops antecipadamente (early termination)');
    } else if (overallTime === 'O(n log n)') {
      summary = '✅ Algoritmo com complexidade LINEARÍTMICA - eficiente para a maioria dos casos.';
      optimizations.push('Já está bem otimizado para algoritmos de ordenação/divisão');
      optimizations.push('Para melhorias marginais, considere ordenação in-place para economizar espaço');
    } else if (overallTime === 'O(n)') {
      summary = '✅ Algoritmo com complexidade LINEAR - eficiente e escalável.';
      optimizations.push('Algoritmo já está bem otimizado');
      optimizations.push('Verifique se pode usar acesso direto O(1) com hash maps se aplicável');
    } else {
      summary = '✅ Algoritmo com complexidade CONSTANTE - ótimo desempenho!';
      optimizations.push('Algoritmo está no nível máximo de eficiência');
    }

    // Sugestões específicas
    if (hasNestedLoops && code.includes('bubble')) {
      optimizations.push('Bubble Sort tem O(n²). Considere Quick Sort O(n log n) ou Merge Sort O(n log n)');
    }

    if (code.includes('.shift()') || code.includes('.unshift(')) {
      optimizations.push('shift() e unshift() são O(n). Use push() e pop() que são O(1) quando possível');
    }

    const result: AnalysisResult = {
      id: Date.now().toString(),
      timestamp: new Date(),
      language,
      code,
      lines: lineAnalyses,
      overallTimeComplexity: overallTime,
      overallSpaceComplexity: overallSpace,
      summary,
      optimizations,
      score
    };

    return result;
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);

    setTimeout(() => {
      const result = analyzeComplexity(code, language);
      setCurrentResult(result);

      // Adicionar ao histórico
      const newHistory = [result, ...history].slice(0, 10); // Manter últimos 10
      setHistory(newHistory);
      localStorage.setItem('complexity_analysis_history', JSON.stringify(newHistory));

      setIsAnalyzing(false);
    }, 1500);
  };

  const handleReset = () => {
    setCode(codeTemplates[language]);
    setCurrentResult(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('complexity_analysis_history');
  };

  const loadFromHistory = (result: AnalysisResult) => {
    setLanguage(result.language);
    setCode(result.code);
    setCurrentResult(result);
  };

  const getComplexityColor = (complexity: string) => {
    if (complexity.includes('2ⁿ') || complexity.includes('n³')) return 'bg-red-500';
    if (complexity.includes('n²')) return 'bg-orange-500';
    if (complexity.includes('n log n')) return 'bg-yellow-500';
    if (complexity.includes('O(n)')) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    if (score >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold mb-2">🔍 Analisador de Complexidade Computacional</h3>
        <p className="text-sm text-muted-foreground">
          Cole seu código e descubra sua complexidade de tempo e espaço, linha por linha
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <Select value={language} onValueChange={(v) => handleLanguageChange(v as Language)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="javascript">🟨 JavaScript</SelectItem>
            <SelectItem value="python">🐍 Python</SelectItem>
            <SelectItem value="java">☕ Java</SelectItem>
            <SelectItem value="cpp">⚡ C++</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          <Play className="w-4 h-4" />
          {isAnalyzing ? 'Analisando...' : 'Analisar Complexidade'}
        </Button>

        <Button onClick={handleReset} variant="outline" className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Resetar
        </Button>
      </div>

      <Tabs defaultValue="editor" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="editor">Editor</TabsTrigger>
          <TabsTrigger value="analysis">Análise Detalhada</TabsTrigger>
          <TabsTrigger value="history">Histórico</TabsTrigger>
        </TabsList>

        {/* Editor Tab */}
        <TabsContent value="editor" className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Cole seu código aqui:</label>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="font-mono text-sm min-h-[300px]"
              placeholder="Cole seu algoritmo aqui..."
            />
          </div>

          {currentResult && (
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Resultado da Análise
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Complexidade de Tempo
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className={`text-2xl font-bold ${getComplexityColor(currentResult.overallTimeComplexity)} bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent`}>
                        {currentResult.overallTimeComplexity}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4" />
                        Complexidade de Espaço
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-primary">
                        {currentResult.overallSpaceComplexity}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Score de Eficiência</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className={`text-2xl font-bold ${getScoreColor(currentResult.score)}`}>
                        {currentResult.score}/100
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm font-medium mb-2">Resumo:</p>
                  <p className="text-sm">{currentResult.summary}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4">
          {currentResult ? (
            <>
              {/* Line by Line Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Análise Linha por Linha</CardTitle>
                  <CardDescription>
                    Complexidade detalhada de cada linha do seu código
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                    <div className="space-y-3">
                      {currentResult.lines.map((lineAnalysis) => (
                        <div
                          key={lineAnalysis.line}
                          className={`p-3 rounded-lg border-l-4 ${
                            lineAnalysis.severity === 'danger'
                              ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                              : lineAnalysis.severity === 'warning'
                              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20'
                              : 'border-green-500 bg-green-50 dark:bg-green-950/20'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <Badge variant="outline" className="font-mono text-xs">
                              L{lineAnalysis.line}
                            </Badge>
                            <div className="flex-1 space-y-2">
                              <SyntaxHighlighter
                                language={language}
                                style={dracula}
                                customStyle={{
                                  margin: 0,
                                  padding: '8px',
                                  fontSize: '12px',
                                  borderRadius: '4px',
                                }}
                              >
                                {lineAnalysis.code.trim()}
                              </SyntaxHighlighter>
                              <div className="flex flex-wrap gap-2 items-center text-xs">
                                <Badge className={getComplexityColor(lineAnalysis.timeComplexity)}>
                                  Tempo: {lineAnalysis.timeComplexity}
                                </Badge>
                                <Badge variant="secondary">
                                  Espaço: {lineAnalysis.spaceComplexity}
                                </Badge>
                                {lineAnalysis.severity === 'danger' && (
                                  <AlertCircle className="w-4 h-4 text-red-500" />
                                )}
                                {lineAnalysis.severity === 'good' && (
                                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {lineAnalysis.explanation}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Optimizations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Sugestões de Otimização
                  </CardTitle>
                  <CardDescription>
                    Dicas para melhorar a eficiência do seu algoritmo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {currentResult.optimizations.map((opt, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-primary font-bold">•</span>
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhuma análise disponível. Cole seu código e clique em "Analisar Complexidade"
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold">Análises Anteriores</h4>
            {history.length > 0 && (
              <Button onClick={handleClearHistory} variant="outline" size="sm" className="gap-2">
                <Trash2 className="w-4 h-4" />
                Limpar Histórico
              </Button>
            )}
          </div>

          {history.length > 0 ? (
            <ScrollArea className="h-[500px]">
              <div className="space-y-3">
                {history.map((result) => (
                  <Card
                    key={result.id}
                    className="cursor-pointer hover:border-primary transition-colors"
                    onClick={() => loadFromHistory(result)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <History className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {result.timestamp.toLocaleString('pt-BR')}
                          </span>
                        </div>
                        <Badge>{result.language}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex gap-2">
                        <Badge className={getComplexityColor(result.overallTimeComplexity)}>
                          {result.overallTimeComplexity}
                        </Badge>
                        <Badge variant="secondary">
                          Espaço: {result.overallSpaceComplexity}
                        </Badge>
                        <Badge variant="outline" className={getScoreColor(result.score)}>
                          Score: {result.score}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {result.code}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <History className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhuma análise no histórico ainda
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Info */}
      <div className="bg-muted/50 rounded-lg p-4 text-sm">
        <h4 className="font-bold mb-2">💡 Como usar o Analisador:</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Cole seu código no editor ou use o template fornecido</li>
          <li>• Clique em "Analisar Complexidade" para obter análise detalhada</li>
          <li>• Veja a complexidade linha por linha na aba "Análise Detalhada"</li>
          <li>• Receba sugestões de otimização personalizadas</li>
          <li>• Histórico salva automaticamente suas últimas 10 análises</li>
        </ul>
      </div>
    </div>
  );
};
