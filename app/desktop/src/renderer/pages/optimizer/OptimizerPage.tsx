import { useState } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Sparkles,
  Play,
  CheckCircle,
  AlertTriangle,
  Info,
  TrendingUp,
  Code2,
  Lightbulb,
} from 'lucide-react';

const languages = [
  { value: 'javascript', label: 'JavaScript', ext: javascript() },
  { value: 'python', label: 'Python', ext: python() },
  { value: 'java', label: 'Java', ext: java() },
  { value: 'cpp', label: 'C++', ext: cpp() },
];

const sampleCode = `function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        if (!duplicates.includes(arr[i])) {
          duplicates.push(arr[i]);
        }
      }
    }
  }
  return duplicates;
}`;

const optimizedCode = `function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const num of arr) {
    if (seen.has(num)) {
      duplicates.add(num);
    } else {
      seen.add(num);
    }
  }

  return Array.from(duplicates);
}`;

interface Suggestion {
  type: 'error' | 'warning' | 'info' | 'success';
  title: string;
  description: string;
  improvement: string;
}

export default function OptimizerPage() {
  const [code, setCode] = useState(sampleCode);
  const [language, setLanguage] = useState('javascript');
  const [analyzing, setAnalyzing] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [optimized, setOptimized] = useState('');
  const [showOptimized, setShowOptimized] = useState(false);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setSuggestions([]);
    setOptimized('');
    setShowOptimized(false);

    // Simulação de análise
    setTimeout(() => {
      const newSuggestions: Suggestion[] = [
        {
          type: 'error',
          title: 'Complexidade O(n²) Detectada',
          description: 'Loop aninhado encontrado nas linhas 3-7. Isso resulta em complexidade quadrática.',
          improvement: 'Use um Set ou Map para reduzir para O(n)',
        },
        {
          type: 'warning',
          title: 'Uso Ineficiente de Array.includes()',
          description: 'O método includes() tem complexidade O(n), tornando o loop ainda mais lento.',
          improvement: 'Substitua por Set para verificação O(1)',
        },
        {
          type: 'info',
          title: 'Alocação de Memória',
          description: 'Múltiplas operações push() podem causar realocações de array.',
          improvement: 'Considere usar Set e converter para array no final',
        },
        {
          type: 'success',
          title: 'Otimização Disponível',
          description: 'Este código pode ser otimizado de O(n²) para O(n) usando estruturas de dados apropriadas.',
          improvement: 'Veja o código otimizado sugerido',
        },
      ];

      setSuggestions(newSuggestions);
      setOptimized(optimizedCode);
      setAnalyzing(false);
    }, 2000);
  };

  const getCurrentLanguageExt = () => {
    const lang = languages.find((l) => l.value === language);
    return lang?.ext || javascript();
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getColorForType = (type: string) => {
    switch (type) {
      case 'error':
        return 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20';
      case 'warning':
        return 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20';
      case 'info':
        return 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20';
      case 'success':
        return 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20';
      default:
        return 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Otimizador de Código
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Receba sugestões inteligentes para melhorar seu código
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Editor Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Language Selector */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Linguagem de Programação:
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Code Editor */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Código Original
                  </span>
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  {analyzing ? 'Analisando...' : 'Analisar & Otimizar'}
                </button>
              </div>
              <CodeMirror
                value={code}
                height="400px"
                theme={oneDark}
                extensions={[getCurrentLanguageExt()]}
                onChange={(value) => setCode(value)}
                className="text-sm"
              />
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Lightbulb className="w-6 h-6 text-yellow-500" />
                  Sugestões de Otimização
                </h2>

                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className={`rounded-xl shadow p-4 border ${getColorForType(suggestion.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      {getIconForType(suggestion.type)}
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                          {suggestion.title}
                        </h3>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                          {suggestion.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                          <span className="text-green-700 dark:text-green-300 font-medium">
                            {suggestion.improvement}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Optimized Code */}
            {optimized && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Código Otimizado
                    </span>
                  </div>
                  <button
                    onClick={() => setShowOptimized(!showOptimized)}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {showOptimized ? 'Ocultar' : 'Mostrar'}
                  </button>
                </div>
                {showOptimized && (
                  <CodeMirror
                    value={optimized}
                    height="400px"
                    theme={oneDark}
                    extensions={[getCurrentLanguageExt()]}
                    editable={false}
                    className="text-sm"
                  />
                )}
              </div>
            )}

            {/* Comparison */}
            {optimized && showOptimized && (
              <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Melhorias Alcançadas
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm opacity-90 mb-1">Complexidade</p>
                    <p className="text-2xl font-bold">O(n²) → O(n)</p>
                    <p className="text-xs opacity-75">Redução de 95% no pior caso</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-90 mb-1">Performance</p>
                    <p className="text-2xl font-bold">100x mais rápido</p>
                    <p className="text-xs opacity-75">Para arrays grandes</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-90 mb-1">Legibilidade</p>
                    <p className="text-2xl font-bold">+40%</p>
                    <p className="text-xs opacity-75">Código mais limpo</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Optimization Categories */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Categorias de Otimização
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <span className="text-gray-700 dark:text-gray-300">Complexidade</span>
                  <span className="text-xs px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded">
                    Alta
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <span className="text-gray-700 dark:text-gray-300">Performance</span>
                  <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded">
                    Média
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <span className="text-gray-700 dark:text-gray-300">Memória</span>
                  <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded">
                    Baixa
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <span className="text-gray-700 dark:text-gray-300">Legibilidade</span>
                  <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
                    Ótima
                  </span>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Boas Práticas
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  Use estruturas de dados apropriadas (Set, Map)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  Evite loops aninhados quando possível
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  Prefira métodos built-in otimizados
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  Minimize alocações de memória
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  Use early returns para evitar processamento
                </li>
              </ul>
            </div>

            {/* Common Patterns */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Padrões Comuns
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-300">
                    Array.includes() → Set.has()
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    O(n) → O(1)
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-300">
                    Nested loops → Hash table
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    O(n²) → O(n)
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-300">
                    Array.push() → Pre-allocate
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Evita realocações
                  </p>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg p-4 text-white">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Dica Pro
              </h3>
              <p className="text-sm opacity-90">
                Sempre meça a performance antes e depois das otimizações. Nem toda
                otimização vale a pena em termos de legibilidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
