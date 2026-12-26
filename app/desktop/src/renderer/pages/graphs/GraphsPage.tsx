import { useState } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  GitBranch,
  Play,
  Info,
  Network,
  ListTree,
} from 'lucide-react';

const sampleGraphCode = `// Exemplo de Grafo (Lista de Adjacências)
const graph = {
  'A': ['B', 'C'],
  'B': ['A', 'D', 'E'],
  'C': ['A', 'F'],
  'D': ['B'],
  'E': ['B', 'F'],
  'F': ['C', 'E']
};

function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  console.log(start);

  for (const neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }

  return visited;
}`;

const sampleTreeCode = `// Exemplo de Árvore Binária
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

function inorderTraversal(root, result = []) {
  if (root === null) return result;

  inorderTraversal(root.left, result);
  result.push(root.value);
  inorderTraversal(root.right, result);

  return result;
}`;

export default function GraphsPage() {
  const [activeTab, setActiveTab] = useState<'graph' | 'tree'>('graph');
  const [code, setCode] = useState(sampleGraphCode);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleTabChange = (tab: 'graph' | 'tree') => {
    setActiveTab(tab);
    setCode(tab === 'graph' ? sampleGraphCode : sampleTreeCode);
    setResult(null);
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);

    // Simulação de análise
    setTimeout(() => {
      if (activeTab === 'graph') {
        setResult({
          type: 'Grafo',
          nodes: 6,
          edges: 7,
          isConnected: true,
          hasCycle: true,
          algorithm: 'DFS (Depth-First Search)',
          complexity: 'O(V + E)',
          properties: [
            'Grafo não direcionado',
            'Contém ciclos',
            'Totalmente conectado',
            'Não é uma árvore',
          ],
        });
      } else {
        setResult({
          type: 'Árvore Binária',
          nodes: 7,
          height: 3,
          isBalanced: false,
          algorithm: 'In-order Traversal',
          complexity: 'O(n)',
          properties: [
            'Árvore binária',
            'Percurso em ordem (in-order)',
            'Altura: 3',
            'Não balanceada',
          ],
        });
      }
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Análise de Grafos e Árvores
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Visualize e analise estruturas de dados complexas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-2 border border-gray-200 dark:border-gray-700 flex gap-2">
              <button
                onClick={() => handleTabChange('graph')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition font-medium ${
                  activeTab === 'graph'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Network className="w-5 h-5" />
                Grafos
              </button>
              <button
                onClick={() => handleTabChange('tree')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition font-medium ${
                  activeTab === 'tree'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <ListTree className="w-5 h-5" />
                Árvores
              </button>
            </div>

            {/* Code Editor */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Editor de {activeTab === 'graph' ? 'Grafo' : 'Árvore'}
                  </span>
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  {analyzing ? 'Analisando...' : 'Analisar'}
                </button>
              </div>
              <CodeMirror
                value={code}
                height="500px"
                theme={oneDark}
                extensions={[javascript()]}
                onChange={(value) => setCode(value)}
                className="text-sm"
              />
            </div>

            {/* Results */}
            {result && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Resultado da Análise
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">
                      Tipo
                    </p>
                    <p className="text-xl font-bold text-blue-900 dark:text-blue-300">
                      {result.type}
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm text-green-600 dark:text-green-400 mb-1">
                      Nós
                    </p>
                    <p className="text-xl font-bold text-green-900 dark:text-green-300">
                      {result.nodes}
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">
                      Algoritmo
                    </p>
                    <p className="text-lg font-bold text-purple-900 dark:text-purple-300">
                      {result.algorithm}
                    </p>
                  </div>

                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">
                      Complexidade
                    </p>
                    <p className="text-xl font-bold text-orange-900 dark:text-orange-300 font-mono">
                      {result.complexity}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                    Propriedades:
                  </h3>
                  <ul className="space-y-2">
                    {result.properties.map((prop: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-blue-600 dark:text-blue-400">✓</span>
                        {prop}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Info Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Informações
                </h3>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                {activeTab === 'graph' ? (
                  <>
                    <p>
                      <strong>Grafos</strong> são estruturas que representam relações
                      entre objetos.
                    </p>
                    <p>
                      Composto por <strong>vértices</strong> (nós) e{' '}
                      <strong>arestas</strong> (conexões).
                    </p>
                    <p>Algoritmos comuns:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>DFS (Busca em Profundidade)</li>
                      <li>BFS (Busca em Largura)</li>
                      <li>Dijkstra</li>
                      <li>Bellman-Ford</li>
                      <li>Kruskal</li>
                      <li>Prim</li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p>
                      <strong>Árvores</strong> são grafos acíclicos conectados.
                    </p>
                    <p>
                      Cada nó pode ter zero ou mais filhos, mas apenas um pai.
                    </p>
                    <p>Tipos de percurso:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>In-order (esquerda, raiz, direita)</li>
                      <li>Pre-order (raiz, esquerda, direita)</li>
                      <li>Post-order (esquerda, direita, raiz)</li>
                      <li>Level-order (por nível)</li>
                    </ul>
                  </>
                )}
              </div>
            </div>

            {/* Complexity Reference */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                Complexidades Comuns
              </h3>
              <div className="space-y-2 text-sm">
                {activeTab === 'graph' ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">DFS/BFS</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(V + E)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Dijkstra</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(V²)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Kruskal</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(E log E)
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Percurso</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(n)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Busca (BST)</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(log n)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Inserção</span>
                      <span className="font-mono text-gray-900 dark:text-white">
                        O(log n)
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
