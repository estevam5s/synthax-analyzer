import { useState } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Library,
  Search,
  Copy,
  CheckCircle,
  Code2,
  TrendingUp,
} from 'lucide-react';

interface Algorithm {
  id: string;
  name: string;
  category: string;
  complexity: {
    time: string;
    space: string;
  };
  description: string;
  code: string;
  uses: string[];
}

const algorithms: Algorithm[] = [
  {
    id: '1',
    name: 'Busca Binária',
    category: 'Busca',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    description: 'Busca eficiente em arrays ordenados dividindo o espaço de busca pela metade.',
    code: `function buscaBinaria(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
    uses: ['Arrays ordenados', 'Otimização de busca', 'Problemas de decisão'],
  },
  {
    id: '2',
    name: 'Bubble Sort',
    category: 'Ordenação',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    description: 'Algoritmo de ordenação simples que compara elementos adjacentes.',
    code: `function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return arr;
}`,
    uses: ['Didático', 'Arrays pequenos', 'Dados quase ordenados'],
  },
  {
    id: '3',
    name: 'Quick Sort',
    category: 'Ordenação',
    complexity: { time: 'O(n log n)', space: 'O(log n)' },
    description: 'Algoritmo de ordenação eficiente usando divisão e conquista.',
    code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    uses: ['Ordenação geral', 'Grandes volumes de dados', 'In-place sorting'],
  },
  {
    id: '4',
    name: 'Merge Sort',
    category: 'Ordenação',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    description: 'Algoritmo estável de ordenação usando divisão e conquista.',
    code: `function mergeSort(arr) {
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

  return result.concat(left.slice(i), right.slice(j));
}`,
    uses: ['Ordenação estável', 'Dados externos', 'Linked lists'],
  },
  {
    id: '5',
    name: 'DFS (Busca em Profundidade)',
    category: 'Grafos',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    description: 'Algoritmo de travessia de grafos que explora o máximo possível antes de voltar.',
    code: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  console.log(start);

  for (const neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }

  return visited;
}`,
    uses: ['Travessia de grafos', 'Detecção de ciclos', 'Ordenação topológica'],
  },
  {
    id: '6',
    name: 'BFS (Busca em Largura)',
    category: 'Grafos',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    description: 'Algoritmo de travessia que explora todos os vizinhos antes de avançar.',
    code: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];

  while (queue.length > 0) {
    const vertex = queue.shift();
    console.log(vertex);

    for (const neighbor of graph[vertex] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return visited;
}`,
    uses: ['Menor caminho', 'Níveis em árvore', 'Redes sociais'],
  },
  {
    id: '7',
    name: 'Dijkstra',
    category: 'Grafos',
    complexity: { time: 'O((V + E) log V)', space: 'O(V)' },
    description: 'Encontra o caminho mais curto de um vértice para todos os outros.',
    code: `function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();
  const pq = [[0, start]];

  for (const vertex in graph) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [currentDist, current] = pq.shift();

    if (visited.has(current)) continue;
    visited.add(current);

    for (const [neighbor, weight] of graph[current]) {
      const distance = currentDist + weight;

      if (distance < distances[neighbor]) {
        distances[neighbor] = distance;
        pq.push([distance, neighbor]);
      }
    }
  }

  return distances;
}`,
    uses: ['GPS/Mapas', 'Roteamento de rede', 'Menor caminho ponderado'],
  },
  {
    id: '8',
    name: 'Fibonacci Dinâmico',
    category: 'Programação Dinâmica',
    complexity: { time: 'O(n)', space: 'O(n)' },
    description: 'Cálculo eficiente de Fibonacci usando memoização.',
    code: `function fibonacci(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}

// Versão iterativa
function fibonacciIterativo(n) {
  if (n <= 1) return n;

  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }

  return b;
}`,
    uses: ['Sequências', 'Otimização recursiva', 'Didático'],
  },
];

export default function LibraryPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<Algorithm | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copied, setCopied] = useState(false);

  const categories = ['all', ...Array.from(new Set(algorithms.map((a) => a.category)))];

  const filteredAlgorithms = algorithms.filter((algo) => {
    const matchesCategory = selectedCategory === 'all' || algo.category === selectedCategory;
    const matchesSearch =
      algo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      algo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      algo.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = () => {
    if (selectedAlgorithm) {
      navigator.clipboard.writeText(selectedAlgorithm.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Library className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            Biblioteca de Algoritmos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Explore implementações de algoritmos clássicos com análise de complexidade
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar algoritmos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition capitalize ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {category === 'all' ? 'Todos' : category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de Algoritmos */}
          <div className="space-y-3">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              {filteredAlgorithms.length} Algoritmos
            </h2>

            {filteredAlgorithms.map((algo) => (
              <button
                key={algo.id}
                onClick={() => setSelectedAlgorithm(algo)}
                className={`w-full text-left bg-white dark:bg-gray-800 rounded-lg shadow p-4 border transition ${
                  selectedAlgorithm?.id === algo.id
                    ? 'border-blue-500 ring-2 ring-blue-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 dark:text-white">{algo.name}</h3>
                  <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded">
                    {algo.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {algo.description}
                </p>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono text-gray-700 dark:text-gray-300">
                    T: {algo.complexity.time}
                  </span>
                  <span className="font-mono text-gray-700 dark:text-gray-300">
                    S: {algo.complexity.space}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detalhes do Algoritmo */}
          <div className="lg:col-span-2 space-y-4">
            {selectedAlgorithm ? (
              <>
                {/* Info */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-bold text-2xl text-gray-900 dark:text-white mb-2">
                        {selectedAlgorithm.name}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {selectedAlgorithm.description}
                      </p>
                    </div>
                    <span className="text-sm px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded">
                      {selectedAlgorithm.category}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm text-green-700 dark:text-green-400 font-medium">
                          Complexidade Temporal
                        </span>
                      </div>
                      <p className="font-mono font-bold text-lg text-green-900 dark:text-green-300">
                        {selectedAlgorithm.complexity.time}
                      </p>
                    </div>

                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-sm text-purple-700 dark:text-purple-400 font-medium">
                          Complexidade Espacial
                        </span>
                      </div>
                      <p className="font-mono font-bold text-lg text-purple-900 dark:text-purple-300">
                        {selectedAlgorithm.complexity.space}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                      Casos de Uso:
                    </h3>
                    <ul className="space-y-1">
                      {selectedAlgorithm.uses.map((use, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                        >
                          <span className="text-blue-600 dark:text-blue-400">•</span>
                          {use}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Code */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Implementação
                      </span>
                    </div>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-2 px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                  <CodeMirror
                    value={selectedAlgorithm.code}
                    height="400px"
                    theme={oneDark}
                    extensions={[javascript()]}
                    editable={false}
                    className="text-sm"
                  />
                </div>
              </>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 border border-gray-200 dark:border-gray-700 text-center">
                <Library className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Selecione um Algoritmo
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Escolha um algoritmo da lista para ver detalhes e implementação
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
