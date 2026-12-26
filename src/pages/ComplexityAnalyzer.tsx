import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  Play,
  Settings,
  Save,
  Copy,
  Download,
  Upload,
  Maximize2,
  Minimize2,
  Terminal,
  FileCode,
  Braces,
  BarChart3,
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  TrendingUp,
  RefreshCw,
  Eye,
  EyeOff,
  Palette,
  Type,
  Moon,
  Sun,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

// Advanced complexity analysis engine
interface ComplexityResult {
  timeComplexity: string;
  spaceComplexity: string;
  bestCase: string;
  averageCase: string;
  worstCase: string;
  details: {
    loops: number;
    nestedLoops: number;
    recursiveCalls: number;
    recursionDepth: number;
    dataStructures: string[];
    algorithmType: string;
    optimizationLevel: string;
    performanceRating: number;
  };
  suggestions: string[];
  warnings: string[];
  breakdown: Array<{
    line: number;
    operation: string;
    complexity: string;
    impact: string;
  }>;
}

interface LanguageConfig {
  name: string;
  extension: string;
  icon: any;
  color: string;
  keywords: string[];
  loopPatterns: RegExp[];
  functionPatterns: RegExp[];
}

const languages: Record<string, LanguageConfig> = {
  javascript: {
    name: 'JavaScript',
    extension: 'js',
    icon: FileCode,
    color: '#f7df1e',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'class', 'async', 'await'],
    loopPatterns: [/for\s*\(/g, /while\s*\(/g, /forEach/g, /map\s*\(/g, /filter\s*\(/g, /reduce\s*\(/g],
    functionPatterns: [/function\s+\w+/g, /const\s+\w+\s*=\s*\(/g, /=>\s*{/g],
  },
  typescript: {
    name: 'TypeScript',
    extension: 'ts',
    icon: Code,
    color: '#3178c6',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'class', 'interface', 'type', 'async', 'await'],
    loopPatterns: [/for\s*\(/g, /while\s*\(/g, /forEach/g, /map\s*\(/g, /filter\s*\(/g, /reduce\s*\(/g],
    functionPatterns: [/function\s+\w+/g, /const\s+\w+\s*=\s*\(/g, /=>\s*{/g],
  },
  python: {
    name: 'Python',
    extension: 'py',
    icon: Code,
    color: '#3776ab',
    keywords: ['def', 'class', 'if', 'elif', 'else', 'for', 'while', 'return', 'import', 'from', 'lambda', 'async', 'await'],
    loopPatterns: [/for\s+\w+\s+in/g, /while\s+.+:/g, /map\s*\(/g, /filter\s*\(/g],
    functionPatterns: [/def\s+\w+/g, /lambda\s+/g],
  },
  java: {
    name: 'Java',
    extension: 'java',
    icon: Code,
    color: '#007396',
    keywords: ['public', 'private', 'protected', 'class', 'interface', 'void', 'int', 'String', 'if', 'else', 'for', 'while', 'return'],
    loopPatterns: [/for\s*\(/g, /while\s*\(/g, /forEach/g, /stream\(\)/g],
    functionPatterns: [/public\s+\w+\s+\w+\s*\(/g, /private\s+\w+\s+\w+\s*\(/g],
  },
  cpp: {
    name: 'C++',
    extension: 'cpp',
    icon: Code,
    color: '#00599c',
    keywords: ['int', 'void', 'class', 'struct', 'if', 'else', 'for', 'while', 'return', 'public', 'private', 'namespace'],
    loopPatterns: [/for\s*\(/g, /while\s*\(/g],
    functionPatterns: [/\w+\s+\w+\s*\(/g],
  },
  go: {
    name: 'Go',
    extension: 'go',
    icon: Code,
    color: '#00add8',
    keywords: ['func', 'package', 'import', 'if', 'else', 'for', 'return', 'type', 'struct', 'interface'],
    loopPatterns: [/for\s+/g, /range\s+/g],
    functionPatterns: [/func\s+\w+/g],
  },
  rust: {
    name: 'Rust',
    extension: 'rs',
    icon: Code,
    color: '#ce422b',
    keywords: ['fn', 'let', 'mut', 'if', 'else', 'for', 'while', 'return', 'struct', 'impl', 'trait'],
    loopPatterns: [/for\s+\w+\s+in/g, /while\s+/g, /loop\s*{/g],
    functionPatterns: [/fn\s+\w+/g],
  },
};

const themes = {
  'vs-dark': {
    name: 'VS Dark',
    background: '#1e1e1e',
    foreground: '#d4d4d4',
    lineNumber: '#858585',
    selection: '#264f78',
    keyword: '#569cd6',
    string: '#ce9178',
    number: '#b5cea8',
    comment: '#6a9955',
    function: '#dcdcaa',
  },
  'monokai': {
    name: 'Monokai',
    background: '#272822',
    foreground: '#f8f8f2',
    lineNumber: '#90908a',
    selection: '#49483e',
    keyword: '#f92672',
    string: '#e6db74',
    number: '#ae81ff',
    comment: '#75715e',
    function: '#a6e22e',
  },
  'github-dark': {
    name: 'GitHub Dark',
    background: '#0d1117',
    foreground: '#c9d1d9',
    lineNumber: '#6e7681',
    selection: '#264f78',
    keyword: '#ff7b72',
    string: '#a5d6ff',
    number: '#79c0ff',
    comment: '#8b949e',
    function: '#d2a8ff',
  },
  'dracula': {
    name: 'Dracula',
    background: '#282a36',
    foreground: '#f8f8f2',
    lineNumber: '#6272a4',
    selection: '#44475a',
    keyword: '#ff79c6',
    string: '#f1fa8c',
    number: '#bd93f9',
    comment: '#6272a4',
    function: '#50fa7b',
  },
};

// Code examples for each language
const codeExamples: Record<string, string> = {
  javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}`,
  typescript: `function quickSort<T>(arr: T[]): T[] {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const left: T[] = [];
  const middle: T[] = [];
  const right: T[] = [];

  for (const element of arr) {
    if (element < pivot) {
      left.push(element);
    } else if (element > pivot) {
      right.push(element);
    } else {
      middle.push(element);
    }
  }

  return [...quickSort(left), ...middle, ...quickSort(right)];
}`,
  python: `def fibonacci_memo(n, memo=None):
    """Fibonacci with memoization - O(n)"""
    if memo is None:
        memo = {}

    if n in memo:
        return memo[n]

    if n <= 1:
        return n

    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]

def matrix_multiply(A, B):
    """Matrix multiplication - O(n³)"""
    n = len(A)
    C = [[0] * n for _ in range(n)]

    for i in range(n):
        for j in range(n):
            for k in range(n):
                C[i][j] += A[i][k] * B[k][j]

    return C`,
  java: `public class BinarySearchTree {
    private Node root;

    // Search in BST - O(log n) average, O(n) worst
    public boolean search(int value) {
        return searchHelper(root, value);
    }

    private boolean searchHelper(Node node, int value) {
        if (node == null) {
            return false;
        }

        if (value == node.value) {
            return true;
        } else if (value < node.value) {
            return searchHelper(node.left, value);
        } else {
            return searchHelper(node.right, value);
        }
    }

    // Insert in BST - O(log n) average
    public void insert(int value) {
        root = insertHelper(root, value);
    }

    private Node insertHelper(Node node, int value) {
        if (node == null) {
            return new Node(value);
        }

        if (value < node.value) {
            node.left = insertHelper(node.left, value);
        } else if (value > node.value) {
            node.right = insertHelper(node.right, value);
        }

        return node;
    }
}`,
  cpp: `#include <vector>
#include <algorithm>

// Heap Sort - O(n log n)
void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        std::swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(std::vector<int>& arr) {
    int n = arr.size();

    // Build max heap - O(n)
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements from heap - O(n log n)
    for (int i = n - 1; i > 0; i--) {
        std::swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
  go: `package main

// Binary Search - O(log n)
func binarySearch(arr []int, target int) int {
    left, right := 0, len(arr)-1

    for left <= right {
        mid := left + (right-left)/2

        if arr[mid] == target {
            return mid
        } else if arr[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1
}

// Bubble Sort - O(n²)
func bubbleSort(arr []int) {
    n := len(arr)

    for i := 0; i < n-1; i++ {
        swapped := false

        for j := 0; j < n-i-1; j++ {
            if arr[j] > arr[j+1] {
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = true
            }
        }

        if !swapped {
            break
        }
    }
}`,
  rust: `// Quick Sort implementation - O(n log n) average
fn quick_sort<T: Ord>(arr: &mut [T]) {
    if arr.len() <= 1 {
        return;
    }

    let pivot_index = partition(arr);
    let (left, right) = arr.split_at_mut(pivot_index);

    quick_sort(left);
    quick_sort(&mut right[1..]);
}

fn partition<T: Ord>(arr: &mut [T]) -> usize {
    let len = arr.len();
    let pivot_index = len / 2;

    arr.swap(pivot_index, len - 1);

    let mut i = 0;
    for j in 0..len - 1 {
        if arr[j] <= arr[len - 1] {
            arr.swap(i, j);
            i += 1;
        }
    }

    arr.swap(i, len - 1);
    i
}

// Dijkstra's Algorithm - O((V + E) log V)
use std::collections::BinaryHeap;
use std::cmp::Reverse;

fn dijkstra(graph: &Vec<Vec<(usize, i32)>>, start: usize) -> Vec<i32> {
    let n = graph.len();
    let mut dist = vec![i32::MAX; n];
    let mut heap = BinaryHeap::new();

    dist[start] = 0;
    heap.push(Reverse((0, start)));

    while let Some(Reverse((cost, u))) = heap.pop() {
        if cost > dist[u] {
            continue;
        }

        for &(v, weight) in &graph[u] {
            let new_cost = cost + weight;
            if new_cost < dist[v] {
                dist[v] = new_cost;
                heap.push(Reverse((new_cost, v)));
            }
        }
    }

    dist
}`,
};

const ComplexityAnalyzer = () => {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(codeExamples.javascript);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ComplexityResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [showMinimap, setShowMinimap] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [theme, setTheme] = useState<keyof typeof themes>('vs-dark');
  const [tabSize, setTabSize] = useState(2);

  useEffect(() => {
    document.title = "Analisador de Complexidade — AlgoMaster";
  }, []);

  // Update code when language changes
  useEffect(() => {
    setCode(codeExamples[language]);
    setAnalysisResult(null);
  }, [language]);

  // Advanced complexity analysis engine
  const analyzeComplexity = (code: string, lang: string): ComplexityResult => {
    const lines = code.split('\n');
    const langConfig = languages[lang];

    // Count loops
    let loops = 0;
    let nestedLoops = 0;
    let maxNestingLevel = 0;
    let currentNesting = 0;

    langConfig.loopPatterns.forEach(pattern => {
      const matches = code.match(pattern);
      if (matches) loops += matches.length;
    });

    // Detect nested loops
    lines.forEach(line => {
      const loopStart = langConfig.loopPatterns.some(p => p.test(line));
      if (loopStart) {
        currentNesting++;
        maxNestingLevel = Math.max(maxNestingLevel, currentNesting);
      }
      if (line.includes('}') || line.trim().startsWith('return')) {
        currentNesting = Math.max(0, currentNesting - 1);
      }
    });
    nestedLoops = maxNestingLevel;

    // Count recursive calls
    const functionNames = new Set<string>();
    langConfig.functionPatterns.forEach(pattern => {
      const matches = code.match(pattern);
      matches?.forEach(match => {
        const name = match.match(/\w+/)?.[0];
        if (name) functionNames.add(name);
      });
    });

    let recursiveCalls = 0;
    let recursionDepth = 0;
    functionNames.forEach(fname => {
      const regex = new RegExp(`\\b${fname}\\s*\\(`, 'g');
      const calls = code.match(regex);
      if (calls && calls.length > 1) {
        recursiveCalls++;
        recursionDepth = Math.max(recursionDepth, calls.length - 1);
      }
    });

    // Detect data structures
    const dataStructures: string[] = [];
    if (/new\s+(Array|Map|Set|Object)/g.test(code) || /\[\]|\{\}/g.test(code)) {
      dataStructures.push('Array/Object');
    }
    if (/new\s+Map/g.test(code) || /Map\s*\(/g.test(code)) {
      dataStructures.push('HashMap');
    }
    if (/new\s+Set/g.test(code) || /Set\s*\(/g.test(code)) {
      dataStructures.push('HashSet');
    }

    // Determine complexity with enhanced detection
    let timeComplexity = 'O(1)';
    let spaceComplexity = 'O(1)';
    let algorithmType = 'Constante';
    let performanceRating = 10;
    let bestCase = 'O(1)';
    let averageCase = 'O(1)';
    let worstCase = 'O(1)';

    const codeLower = code.toLowerCase();

    // Check for specific algorithm patterns
    const isBinarySearch = codeLower.includes('binary') && codeLower.includes('search');
    const isMergeSort = codeLower.includes('merge') && (codeLower.includes('sort') || recursiveCalls > 0);
    const isQuickSort = codeLower.includes('quick') && (codeLower.includes('sort') || recursiveCalls > 0);
    const isHeapSort = codeLower.includes('heap');
    const isBubbleSort = codeLower.includes('bubble');
    const isDijkstra = codeLower.includes('dijkstra') || (codeLower.includes('heap') && codeLower.includes('graph'));
    const isFibonacci = codeLower.includes('fib');
    const isDP = codeLower.includes('memo') || codeLower.includes('dp') || codeLower.includes('cache') || codeLower.includes('dynamic');
    const isBST = codeLower.includes('bst') || codeLower.includes('tree');
    const hasFactorial = codeLower.includes('factorial') || /n\s*\*\s*.*\(n\s*-\s*1\)/.test(codeLower);

    if (recursiveCalls > 0) {
      if (isDP) {
        timeComplexity = 'O(n)';
        spaceComplexity = 'O(n)';
        algorithmType = 'Programação Dinâmica';
        performanceRating = 8;
        bestCase = 'O(n)';
        averageCase = 'O(n)';
        worstCase = 'O(n)';
      } else if (isMergeSort || isHeapSort) {
        timeComplexity = 'O(n log n)';
        spaceComplexity = isMergeSort ? 'O(n)' : 'O(log n)';
        algorithmType = 'Divisão e Conquista';
        performanceRating = 8;
        bestCase = 'O(n log n)';
        averageCase = 'O(n log n)';
        worstCase = 'O(n log n)';
      } else if (isQuickSort) {
        timeComplexity = 'O(n log n)';
        spaceComplexity = 'O(log n)';
        algorithmType = 'Divisão e Conquista';
        performanceRating = 8;
        bestCase = 'O(n log n)';
        averageCase = 'O(n log n)';
        worstCase = 'O(n²)';
      } else if (isBST || isBinarySearch) {
        timeComplexity = 'O(log n)';
        spaceComplexity = 'O(log n)';
        algorithmType = 'Busca Binária/Árvore';
        performanceRating = 9;
        bestCase = 'O(1)';
        averageCase = 'O(log n)';
        worstCase = 'O(n)';
      } else if (isFibonacci && !isDP) {
        timeComplexity = 'O(2^n)';
        spaceComplexity = 'O(n)';
        algorithmType = 'Recursão Exponencial';
        performanceRating = 2;
        bestCase = 'O(2^n)';
        averageCase = 'O(2^n)';
        worstCase = 'O(2^n)';
      } else if (hasFactorial) {
        timeComplexity = 'O(n!)';
        spaceComplexity = 'O(n)';
        algorithmType = 'Fatorial/Permutações';
        performanceRating = 1;
        bestCase = 'O(n!)';
        averageCase = 'O(n!)';
        worstCase = 'O(n!)';
      } else if (recursionDepth > 1) {
        timeComplexity = 'O(2^n)';
        spaceComplexity = 'O(n)';
        algorithmType = 'Recursão Exponencial';
        performanceRating = 2;
        bestCase = 'O(2^n)';
        averageCase = 'O(2^n)';
        worstCase = 'O(2^n)';
      }
    } else if (isDijkstra) {
      timeComplexity = 'O((V + E) log V)';
      spaceComplexity = 'O(V)';
      algorithmType = 'Algoritmo de Grafos';
      performanceRating = 7;
      bestCase = 'O((V + E) log V)';
      averageCase = 'O((V + E) log V)';
      worstCase = 'O((V + E) log V)';
    } else if (nestedLoops >= 4) {
      timeComplexity = 'O(n⁴)';
      algorithmType = 'Quártico';
      performanceRating = 1;
      bestCase = 'O(n⁴)';
      averageCase = 'O(n⁴)';
      worstCase = 'O(n⁴)';
    } else if (nestedLoops === 3) {
      timeComplexity = 'O(n³)';
      algorithmType = 'Cúbico';
      performanceRating = 3;
      bestCase = 'O(n³)';
      averageCase = 'O(n³)';
      worstCase = 'O(n³)';
    } else if (nestedLoops === 2) {
      if (isBubbleSort) {
        timeComplexity = 'O(n²)';
        algorithmType = 'Quadrático (Bubble Sort)';
        performanceRating = 3;
        bestCase = 'O(n)';
        averageCase = 'O(n²)';
        worstCase = 'O(n²)';
      } else {
        timeComplexity = 'O(n²)';
        algorithmType = 'Quadrático';
        performanceRating = 4;
        bestCase = 'O(n)';
        averageCase = 'O(n²)';
        worstCase = 'O(n²)';
      }
    } else if (loops > 0) {
      if (isBinarySearch) {
        timeComplexity = 'O(log n)';
        algorithmType = 'Logarítmico';
        performanceRating = 9;
        bestCase = 'O(1)';
        averageCase = 'O(log n)';
        worstCase = 'O(log n)';
      } else if (codeLower.includes('sort') && !isBubbleSort) {
        timeComplexity = 'O(n log n)';
        algorithmType = 'Linearítmico';
        performanceRating = 7;
        bestCase = 'O(n log n)';
        averageCase = 'O(n log n)';
        worstCase = 'O(n log n)';
      } else {
        timeComplexity = 'O(n)';
        algorithmType = 'Linear';
        performanceRating = 8;
        bestCase = 'O(1)';
        averageCase = 'O(n)';
        worstCase = 'O(n)';
      }
    }

    if (dataStructures.length > 0) {
      spaceComplexity = 'O(n)';
    }

    // Generate suggestions
    const suggestions: string[] = [];
    if (timeComplexity === 'O(n²)') {
      suggestions.push('Considere usar HashMap para reduzir complexidade para O(n)');
      suggestions.push('Avalie se um algoritmo de ordenação pode ajudar');
    }
    if (timeComplexity === 'O(2^n)') {
      suggestions.push('Implemente memoização para melhorar para O(n)');
      suggestions.push('Use programação dinâmica (bottom-up approach)');
    }
    if (loops > 3) {
      suggestions.push('Tente combinar loops quando possível');
    }

    // Generate warnings
    const warnings: string[] = [];
    if (performanceRating < 5) {
      warnings.push('Complexidade alta detectada - pode ser lento com grandes entradas');
    }
    if (recursionDepth > 10) {
      warnings.push('Recursão profunda - risco de stack overflow');
    }

    // Line-by-line breakdown
    const breakdown: ComplexityResult['breakdown'] = [];
    lines.forEach((line, idx) => {
      if (langConfig.loopPatterns.some(p => p.test(line))) {
        breakdown.push({
          line: idx + 1,
          operation: 'Loop',
          complexity: 'O(n)',
          impact: 'Médio',
        });
      }
      if (functionNames.size > 0 && Array.from(functionNames).some(fn => line.includes(fn + '('))) {
        breakdown.push({
          line: idx + 1,
          operation: 'Chamada Recursiva',
          complexity: 'O(log n) - O(2^n)',
          impact: 'Alto',
        });
      }
    });

    return {
      timeComplexity,
      spaceComplexity,
      bestCase,
      averageCase,
      worstCase,
      details: {
        loops,
        nestedLoops,
        recursiveCalls,
        recursionDepth,
        dataStructures,
        algorithmType,
        optimizationLevel: performanceRating > 6 ? 'Bom' : performanceRating > 4 ? 'Médio' : 'Requer otimização',
        performanceRating,
      },
      suggestions,
      warnings,
      breakdown,
    };
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeComplexity(code, language);
      setAnalysisResult(result);
      setIsAnalyzing(false);
      toast.success('Análise concluída!');
    }, 1200);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    toast.success('Código copiado!');
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `algorithm.${languages[language].extension}`;
    a.click();
    toast.success('Arquivo baixado!');
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setCode(content);
        toast.success('Arquivo carregado!');
      };
      reader.readAsText(file);
    }
  };

  const currentTheme = themes[theme];
  const currentLanguage = languages[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Analisador de Complexidade</h1>
                <p className="text-sm text-muted-foreground">Análise avançada de Big-O para qualquer código</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              <Button
                size="sm"
                onClick={() => setIsFullscreen(!isFullscreen)}
                variant="ghost"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`container mx-auto px-4 py-6 ${isFullscreen ? 'max-w-full' : 'max-w-7xl'}`}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Editor Section */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              {/* VSCode-like toolbar */}
              <div className="bg-[#323233] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <currentLanguage.icon className="h-4 w-4" />
                    <span>algorithm.{currentLanguage.extension}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleUpload}
                    accept=".js,.ts,.py,.java,.cpp,.go,.rs"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => document.getElementById('file-upload')?.click()}
                    className="text-gray-300 hover:text-white h-8"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleDownload}
                    className="text-gray-300 hover:text-white h-8"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCopyCode}
                    className="text-gray-300 hover:text-white h-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="gap-2 bg-primary hover:bg-primary/90 h-8"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Analisando...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Analisar
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Language selector */}
              <div className="bg-[#2d2d30] px-4 py-2 flex items-center gap-2 border-b border-gray-800">
                <Label className="text-gray-300 text-sm">Linguagem:</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-40 h-8 bg-[#3c3c3c] border-gray-700 text-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(languages).map(([key, lang]) => (
                      <SelectItem key={key} value={key}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Code Editor */}
              <div
                className="font-mono text-sm overflow-auto"
                style={{
                  backgroundColor: currentTheme.background,
                  maxHeight: isFullscreen ? 'calc(100vh - 300px)' : '600px',
                }}
              >
                <div className="flex">
                  {showLineNumbers && (
                    <div
                      className="px-4 py-4 select-none"
                      style={{ color: currentTheme.lineNumber }}
                    >
                      {code.split('\n').map((_, i) => (
                        <div key={i} style={{ fontSize: `${fontSize}px`, lineHeight: '24px' }}>
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  )}
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 p-4 bg-transparent outline-none resize-none"
                    style={{
                      color: currentTheme.foreground,
                      fontSize: `${fontSize}px`,
                      lineHeight: '24px',
                      tabSize: tabSize,
                    }}
                    spellCheck={false}
                  />
                  {showMinimap && (
                    <div className="w-20 bg-black/20 p-2 overflow-hidden">
                      <div
                        className="text-[4px] leading-[6px] opacity-50"
                        style={{ color: currentTheme.foreground }}
                      >
                        {code}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Status bar */}
              <div className="bg-primary px-4 py-1.5 flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2">
                    <Braces className="h-3 w-3" />
                    AlgoMaster Pro
                  </span>
                  <span className="text-white/70">•</span>
                  <span className="text-white/70">{currentLanguage.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-white/70">Linhas: {code.split('\n').length}</span>
                  <span className="text-white/70">Chars: {code.length}</span>
                  <span className="text-white/70">UTF-8</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Settings & Analysis Panel */}
          <div className="space-y-6">
            {/* Settings Panel */}
            {showSettings && (
              <Card className="animate-in slide-in-from-right duration-300">
                <CardContent className="p-4 space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Configurações do Editor
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm">Tema</Label>
                      <Select value={theme} onValueChange={(v) => setTheme(v as keyof typeof themes)}>
                        <SelectTrigger className="w-full mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(themes).map(([key, t]) => (
                            <SelectItem key={key} value={key}>
                              {t.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm">Tamanho da Fonte: {fontSize}px</Label>
                      <Slider
                        value={[fontSize]}
                        onValueChange={(v) => setFontSize(v[0])}
                        min={10}
                        max={24}
                        step={1}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-sm">Tamanho do Tab: {tabSize}</Label>
                      <Slider
                        value={[tabSize]}
                        onValueChange={(v) => setTabSize(v[0])}
                        min={2}
                        max={8}
                        step={2}
                        className="mt-2"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Números de Linha</Label>
                      <Switch checked={showLineNumbers} onCheckedChange={setShowLineNumbers} />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Minimapa</Label>
                      <Switch checked={showMinimap} onCheckedChange={setShowMinimap} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Analysis Results */}
            {analysisResult && (
              <Card className="animate-in slide-in-from-right duration-500">
                <CardContent className="p-4">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                      <TabsTrigger value="details">Detalhes</TabsTrigger>
                      <TabsTrigger value="breakdown">Linha a Linha</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4 mt-4">
                      {/* Performance Score */}
                      <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                        <div className="text-5xl font-bold text-primary mb-2">
                          {analysisResult.details.performanceRating}/10
                        </div>
                        <div className="text-sm text-muted-foreground">Score de Performance</div>
                      </div>

                      {/* Complexity Cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-4 bg-secondary/50 rounded-lg border border-primary/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-xs text-muted-foreground">Tempo</span>
                          </div>
                          <div className="text-2xl font-bold text-primary">
                            {analysisResult.timeComplexity}
                          </div>
                        </div>

                        <div className="p-4 bg-secondary/50 rounded-lg border border-accent/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Layers className="h-4 w-4 text-accent" />
                            <span className="text-xs text-muted-foreground">Espaço</span>
                          </div>
                          <div className="text-2xl font-bold text-accent">
                            {analysisResult.spaceComplexity}
                          </div>
                        </div>
                      </div>

                      {/* Algorithm Type */}
                      <div className="p-4 bg-secondary/30 rounded-lg">
                        <div className="text-sm text-muted-foreground mb-1">Tipo de Algoritmo</div>
                        <div className="text-lg font-semibold">{analysisResult.details.algorithmType}</div>
                      </div>

                      {/* Warnings */}
                      {analysisResult.warnings.length > 0 && (
                        <div className="space-y-2">
                          {analysisResult.warnings.map((warning, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                              <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{warning}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Suggestions */}
                      {analysisResult.suggestions.length > 0 && (
                        <div className="space-y-2">
                          <div className="text-sm font-semibold flex items-center gap-2">
                            <Zap className="h-4 w-4 text-primary" />
                            Sugestões de Otimização
                          </div>
                          {analysisResult.suggestions.map((suggestion, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{suggestion}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="details" className="space-y-3 mt-4">
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                          <div className="text-xs text-muted-foreground mb-1">Melhor Caso</div>
                          <div className="text-lg font-bold text-green-500">{analysisResult.bestCase}</div>
                        </div>
                        <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                          <div className="text-xs text-muted-foreground mb-1">Caso Médio</div>
                          <div className="text-lg font-bold text-blue-500">{analysisResult.averageCase}</div>
                        </div>
                        <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                          <div className="text-xs text-muted-foreground mb-1">Pior Caso</div>
                          <div className="text-lg font-bold text-red-500">{analysisResult.worstCase}</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                          <span className="text-sm text-muted-foreground">Loops Detectados</span>
                          <span className="font-semibold">{analysisResult.details.loops}</span>
                        </div>
                        <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                          <span className="text-sm text-muted-foreground">Nível de Aninhamento</span>
                          <span className="font-semibold">{analysisResult.details.nestedLoops}</span>
                        </div>
                        <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                          <span className="text-sm text-muted-foreground">Chamadas Recursivas</span>
                          <span className="font-semibold">{analysisResult.details.recursiveCalls}</span>
                        </div>
                        {analysisResult.details.recursionDepth > 0 && (
                          <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                            <span className="text-sm text-muted-foreground">Profundidade Recursão</span>
                            <span className="font-semibold">{analysisResult.details.recursionDepth}</span>
                          </div>
                        )}
                        <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                          <span className="text-sm text-muted-foreground">Nível de Otimização</span>
                          <span className="font-semibold">{analysisResult.details.optimizationLevel}</span>
                        </div>
                      </div>

                      {analysisResult.details.dataStructures.length > 0 && (
                        <div className="p-3 bg-secondary/30 rounded-lg">
                          <div className="text-sm text-muted-foreground mb-2">Estruturas de Dados</div>
                          <div className="flex flex-wrap gap-2">
                            {analysisResult.details.dataStructures.map((ds, idx) => (
                              <span key={idx} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                                {ds}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="breakdown" className="mt-4">
                      <div className="space-y-2 max-h-96 overflow-auto">
                        {analysisResult.breakdown.length > 0 ? (
                          analysisResult.breakdown.map((item, idx) => (
                            <div key={idx} className="p-3 bg-secondary/30 rounded-lg border border-primary/10">
                              <div className="flex items-start justify-between mb-2">
                                <span className="text-xs font-mono text-muted-foreground">Linha {item.line}</span>
                                <span className={`text-xs px-2 py-0.5 rounded ${
                                  item.impact === 'Alto' ? 'bg-red-500/20 text-red-500' :
                                  item.impact === 'Médio' ? 'bg-yellow-500/20 text-yellow-500' :
                                  'bg-green-500/20 text-green-500'
                                }`}>
                                  {item.impact}
                                </span>
                              </div>
                              <div className="text-sm font-semibold mb-1">{item.operation}</div>
                              <div className="text-xs text-primary font-mono">{item.complexity}</div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <Info className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Nenhuma operação significativa detectada</p>
                          </div>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}

            {/* Quick Info */}
            {!analysisResult && (
              <Card>
                <CardContent className="p-6 text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-primary opacity-50" />
                  <h3 className="font-semibold mb-2">Analisador Pronto</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Cole seu código e clique em "Analisar" para ver a análise de complexidade
                  </p>
                  <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-primary" />
                      <span>Suporta múltiplas linguagens</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-primary" />
                      <span>Análise de Big-O automática</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-primary" />
                      <span>Sugestões de otimização</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplexityAnalyzer;
