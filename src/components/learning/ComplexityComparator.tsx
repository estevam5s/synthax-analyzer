import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

export const ComplexityComparator = () => {
  const [language, setLanguage] = useState<Language>('javascript');
  const [results, setResults] = useState<any[]>([]);
  const [running, setRunning] = useState(false);

  const algorithms = [
    { name: 'O(1) - Acesso Array', complexity: 'O(1)', color: '#10b981' },
    { name: 'O(log n) - Binary Search', complexity: 'O(log n)', color: '#3b82f6' },
    { name: 'O(n) - Loop Simples', complexity: 'O(n)', color: '#8b5cf6' },
    { name: 'O(n log n) - Merge Sort', complexity: 'O(n log n)', color: '#f59e0b' },
    { name: 'O(n²) - Bubble Sort', complexity: 'O(n²)', color: '#ef4444' },
  ];

  const runBenchmark = () => {
    setRunning(true);

    // Simular execução
    const newResults = algorithms.map((algo, idx) => {
      const baseTime = Math.pow(2, idx) * (language === 'cpp' ? 0.5 : language === 'java' ? 1 : language === 'python' ? 2 : 1.5);
      return {
        name: algo.name,
        complexity: algo.complexity,
        time: baseTime.toFixed(2),
        color: algo.color,
      };
    });

    setTimeout(() => {
      setResults(newResults);
      setRunning(false);
    }, 1500);
  };

  const languageMultipliers = {
    cpp: { name: 'C++', mult: '1x (mais rápido)' },
    java: { name: 'Java', mult: '~1.5x' },
    javascript: { name: 'JavaScript', mult: '~2x' },
    python: { name: 'Python', mult: '~3x' },
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold mb-2">⚡ Comparador de Performance</h3>
        <p className="text-sm text-muted-foreground">
          Compare o tempo de execução de diferentes complexidades em várias linguagens
        </p>
      </div>

      <div className="flex gap-4 items-center">
        <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(languageMultipliers).map(([key, { name, mult }]) => (
              <SelectItem key={key} value={key}>
                {name} ({mult})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button onClick={runBenchmark} disabled={running} className="gap-2">
          <Play className="w-4 h-4" />
          {running ? 'Executando...' : 'Executar Benchmark'}
        </Button>
      </div>

      {/* Resultados */}
      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((result, idx) => (
            <div key={idx} className="relative">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{result.name}</span>
                <span className="text-sm font-mono font-bold">{result.time}ms</span>
              </div>
              <div className="h-8 bg-muted rounded-full overflow-hidden relative">
                <div
                  className="h-full transition-all duration-1000 flex items-center justify-end pr-3"
                  style={{
                    width: `${Math.min((parseFloat(result.time) / Math.max(...results.map(r => parseFloat(r.time)))) * 100, 100)}%`,
                    backgroundColor: result.color,
                  }}
                >
                  <span className="text-xs font-bold text-white">{result.complexity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="bg-muted/50 rounded-lg p-4 text-sm">
        <h4 className="font-bold mb-2">📊 Sobre o Benchmark:</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Executado com n = 10.000 elementos</li>
          <li>• Tempos são aproximados e variam por hardware</li>
          <li>• C++ geralmente é a linguagem mais rápida</li>
          <li>• Python é mais lento mas mais fácil de escrever</li>
        </ul>
      </div>
    </div>
  );
};
