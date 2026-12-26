import { useState } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Code2,
  Play,
  AlertCircle,
  TrendingUp,
  CheckCircle,
  FileCode,
} from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const languages = [
  { value: 'javascript', label: 'JavaScript', ext: javascript() },
  { value: 'python', label: 'Python', ext: python() },
  { value: 'java', label: 'Java', ext: java() },
  { value: 'cpp', label: 'C++', ext: cpp() },
];

const complexities = [
  { notation: 'O(1)', name: 'Constante', color: '#10b981' },
  { notation: 'O(log log n)', name: 'Log-log', color: '#84cc16' },
  { notation: 'O(log n)', name: 'Logarítmica', color: '#eab308' },
  { notation: 'O(√n)', name: 'Raiz Quadrada', color: '#f59e0b' },
  { notation: 'O(n)', name: 'Linear', color: '#f97316' },
  { notation: 'O(n log n)', name: 'Linearítmica', color: '#ef4444' },
  { notation: 'O(n log² n)', name: 'Log-quadrática', color: '#dc2626' },
  { notation: 'O(n√n)', name: 'N Raiz N', color: '#b91c1c' },
  { notation: 'O(n²)', name: 'Quadrática', color: '#991b1b' },
  { notation: 'O(n² log n)', name: 'Quadrática Log', color: '#7f1d1d' },
  { notation: 'O(n³)', name: 'Cúbica', color: '#7c2d12' },
  { notation: 'O(2^(n/2))', name: 'Exponencial Média', color: '#78350f' },
  { notation: 'O(2ⁿ)', name: 'Exponencial', color: '#713f12' },
  { notation: 'O(n!)', name: 'Fatorial', color: '#292524' },
];

const sampleCode = `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`;

export default function ComplexityPage() {
  const [code, setCode] = useState(sampleCode);
  const [language, setLanguage] = useState('javascript');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError('');
    setResult(null);

    try {
      if (window.electronAPI) {
        const response = await window.electronAPI.analyzeComplexity({
          code,
          language,
        });

        if (response.success) {
          setResult(response.complexity);
        } else {
          setError(response.error || 'Erro ao analisar código');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao analisar código');
    } finally {
      setAnalyzing(false);
    }
  };

  const getCurrentLanguageExt = () => {
    const lang = languages.find((l) => l.value === language);
    return lang?.ext || javascript();
  };

  const getComplexityInfo = (notation: string) => {
    return complexities.find((c) => c.notation === notation) || complexities[0];
  };

  const chartData = {
    labels: ['1', '10', '100', '1k', '10k', '100k'],
    datasets: complexities.slice(0, 8).map((comp) => ({
      label: comp.notation,
      data: [1, 10, 100, 1000, 10000, 100000].map((n) => {
        if (comp.notation === 'O(1)') return 1;
        if (comp.notation === 'O(log n)') return Math.log2(n);
        if (comp.notation === 'O(n)') return n;
        if (comp.notation === 'O(n log n)') return n * Math.log2(n);
        if (comp.notation === 'O(n²)') return n * n;
        if (comp.notation === 'O(n³)') return n * n * n;
        if (comp.notation === 'O(2ⁿ)') return Math.min(Math.pow(2, Math.log2(n)), 1000000);
        return n;
      }),
      borderColor: comp.color,
      backgroundColor: comp.color + '20',
      borderWidth: 2,
      pointRadius: 3,
    })),
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Comparação de Complexidades',
      },
    },
    scales: {
      y: {
        type: 'logarithmic' as const,
        title: {
          display: true,
          text: 'Operações (escala log)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Tamanho da entrada (n)',
        },
      },
    },
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Análise de Complexidade Big-O
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Analise a complexidade temporal e espacial do seu algoritmo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Editor Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Language Selector */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Linguagem:
                  </label>
                </div>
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
                    Editor de Código
                  </span>
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing || !code.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-4 h-4" />
                  {analyzing ? 'Analisando...' : 'Analisar'}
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

            {/* Error */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-red-900 dark:text-red-300">
                    Erro na análise
                  </h3>
                  <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Results */}
            {result && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Resultado da Análise
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      Complexidade Temporal
                    </h3>
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold"
                      style={{
                        backgroundColor: getComplexityInfo(result.timeComplexity).color + '20',
                        color: getComplexityInfo(result.timeComplexity).color,
                      }}
                    >
                      <TrendingUp className="w-5 h-5" />
                      {result.timeComplexity}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      {getComplexityInfo(result.timeComplexity).name}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      Complexidade Espacial
                    </h3>
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold"
                      style={{
                        backgroundColor: getComplexityInfo(result.spaceComplexity).color + '20',
                        color: getComplexityInfo(result.spaceComplexity).color,
                      }}
                    >
                      <TrendingUp className="w-5 h-5" />
                      {result.spaceComplexity}
                    </div>
                  </div>

                  {result.analysis && result.analysis.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Detalhes da Análise
                      </h3>
                      <ul className="space-y-1">
                        {result.analysis.map((item: string, index: number) => (
                          <li
                            key={index}
                            className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2"
                          >
                            <span className="text-blue-600 dark:text-blue-400">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Complexity Reference */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Referência de Complexidades
              </h3>
              <div className="space-y-2">
                {complexities.map((comp) => (
                  <div
                    key={comp.notation}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: comp.color }}
                      />
                      <span className="font-mono text-sm text-gray-900 dark:text-white">
                        {comp.notation}
                      </span>
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {comp.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
