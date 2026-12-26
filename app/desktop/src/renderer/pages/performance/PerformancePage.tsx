import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Gauge,
  Play,
  Cpu,
  HardDrive,
  Clock,
  Zap,
  BarChart3,
  Monitor,
} from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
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

const sampleCode = `function fibonacci(n) {
  if (n <= 1) return n;

  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

// Executar
const result = fibonacci(40);
console.log(result);`;

interface SystemInfo {
  cpu: {
    manufacturer: string;
    brand: string;
    speed: number;
    cores: number;
  };
  memory: {
    total: number;
    free: number;
  };
  os: {
    platform: string;
    distro: string;
  };
}

export default function PerformancePage() {
  const [code, setCode] = useState(sampleCode);
  const [language, setLanguage] = useState('javascript');
  const [running, setRunning] = useState(false);
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [results, setResults] = useState<any>(null);
  const [executionHistory, setExecutionHistory] = useState<any[]>([]);

  useEffect(() => {
    loadSystemInfo();
  }, []);

  const loadSystemInfo = async () => {
    if (window.electronAPI) {
      const info = await window.electronAPI.getSystemInfo();
      setSystemInfo(info);
    }
  };

  const handleRun = async () => {
    setRunning(true);

    try {
      if (window.electronAPI && language === 'javascript') {
        const response = await window.electronAPI.executeCode({
          code,
          language,
        });

        if (response.success) {
          const newResult = {
            timestamp: new Date().toISOString(),
            language,
            executionTime: response.performance.executionTime,
            memoryUsed: response.performance.memoryUsed.heapUsed,
            platform: systemInfo?.os.platform || 'unknown',
            result: response.result,
          };

          setResults(newResult);
          setExecutionHistory((prev) => [...prev.slice(-9), newResult]);
        }
      } else {
        // Simulação para outras linguagens
        setTimeout(() => {
          const simulatedTime = Math.random() * 100 + 10;
          const simulatedMemory = Math.random() * 1000000;

          const newResult = {
            timestamp: new Date().toISOString(),
            language,
            executionTime: simulatedTime,
            memoryUsed: simulatedMemory,
            platform: systemInfo?.os.platform || 'unknown',
            result: 'Execução simulada (apenas JavaScript é suportado para execução real)',
          };

          setResults(newResult);
          setExecutionHistory((prev) => [...prev.slice(-9), newResult]);
        }, 1000);
      }
    } finally {
      setRunning(false);
    }
  };

  const getCurrentLanguageExt = () => {
    const lang = languages.find((l) => l.value === language);
    return lang?.ext || javascript();
  };

  const formatMemory = (bytes: number) => {
    if (bytes < 1024) return `${bytes.toFixed(2)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const historyChartData = {
    labels: executionHistory.map((_, i) => `Exec ${i + 1}`),
    datasets: [
      {
        label: 'Tempo de Execução (ms)',
        data: executionHistory.map((r) => r.executionTime),
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
      },
    ],
  };

  const memoryChartData = {
    labels: executionHistory.map((_, i) => `Exec ${i + 1}`),
    datasets: [
      {
        label: 'Memória Utilizada (KB)',
        data: executionHistory.map((r) => r.memoryUsed / 1024),
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const comparisonData = {
    labels: ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'Rust'],
    datasets: [
      {
        label: 'Velocidade Relativa',
        data: [100, 75, 95, 150, 140, 155],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(234, 179, 8, 0.8)',
        ],
      },
    ],
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Análise de Performance
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Meça e compare a velocidade de execução do seu código
          </p>
        </div>

        {/* System Info */}
        {systemInfo && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 text-white">
              <div className="flex items-center gap-3">
                <Cpu className="w-8 h-8" />
                <div>
                  <p className="text-sm opacity-90">Processador</p>
                  <p className="font-bold">{systemInfo.cpu.cores} Cores</p>
                  <p className="text-xs opacity-75">{systemInfo.cpu.speed} GHz</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-4 text-white">
              <div className="flex items-center gap-3">
                <HardDrive className="w-8 h-8" />
                <div>
                  <p className="text-sm opacity-90">Memória RAM</p>
                  <p className="font-bold">
                    {(systemInfo.memory.total / (1024 ** 3)).toFixed(1)} GB
                  </p>
                  <p className="text-xs opacity-75">Total</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-4 text-white">
              <div className="flex items-center gap-3">
                <Monitor className="w-8 h-8" />
                <div>
                  <p className="text-sm opacity-90">Sistema</p>
                  <p className="font-bold capitalize">{systemInfo.os.platform}</p>
                  <p className="text-xs opacity-75">{systemInfo.os.distro}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-4 text-white">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-8 h-8" />
                <div>
                  <p className="text-sm opacity-90">Execuções</p>
                  <p className="font-bold">{executionHistory.length}</p>
                  <p className="text-xs opacity-75">Total</p>
                </div>
              </div>
            </div>
          </div>
        )}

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
                  <Gauge className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Editor de Código
                  </span>
                </div>
                <button
                  onClick={handleRun}
                  disabled={running}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  <Play className="w-4 h-4" />
                  {running ? 'Executando...' : 'Executar'}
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

            {/* Results */}
            {results && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  Resultados da Execução
                </h2>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        Tempo de Execução
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">
                      {results.executionTime.toFixed(2)} ms
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 mb-1">
                      <HardDrive className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <p className="text-sm text-green-600 dark:text-green-400">
                        Memória Usada
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-300">
                      {formatMemory(results.memoryUsed)}
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2 mb-1">
                      <Monitor className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <p className="text-sm text-purple-600 dark:text-purple-400">
                        Plataforma
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-purple-900 dark:text-purple-300 capitalize">
                      {results.platform}
                    </p>
                  </div>
                </div>

                {results.result && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Resultado:
                    </p>
                    <pre className="text-sm text-gray-900 dark:text-white font-mono">
                      {JSON.stringify(results.result, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* Execution History Charts */}
            {executionHistory.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                    Histórico de Tempo
                  </h3>
                  <Line data={memoryChartData} options={{ responsive: true }} />
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                    Histórico de Memória
                  </h3>
                  <Bar data={historyChartData} options={{ responsive: true }} />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Language Comparison */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Comparação de Linguagens
              </h3>
              <Bar
                data={comparisonData}
                options={{
                  responsive: true,
                  indexAxis: 'y' as const,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                }}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                *Velocidades relativas aproximadas
              </p>
            </div>

            {/* Performance Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Dicas de Performance
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  Evite loops aninhados desnecessários
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  Use estruturas de dados apropriadas
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  Minimize alocações de memória
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  Considere memoização para funções recursivas
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  Prefira algoritmos de menor complexidade
                </li>
              </ul>
            </div>

            {/* Benchmark Info */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg p-4 text-white">
              <h3 className="font-bold mb-2">Benchmark Info</h3>
              <p className="text-sm opacity-90">
                Execute múltiplas vezes para obter médias mais precisas e comparar
                diferentes implementações.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
