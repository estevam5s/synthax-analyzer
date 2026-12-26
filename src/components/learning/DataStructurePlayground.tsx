import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2, Play, RotateCcw } from 'lucide-react';

type StructureType = 'bst' | 'graph';
type TraversalType = 'inorder' | 'preorder' | 'postorder' | 'bfs' | 'dfs';

interface TreeNode {
  value: number;
  x: number;
  y: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

interface GraphNode {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface GraphEdge {
  from: number;
  to: number;
}

export const DataStructurePlayground = () => {
  const [structureType, setStructureType] = useState<StructureType>('bst');
  const [inputValue, setInputValue] = useState('');
  const [tree, setTree] = useState<TreeNode | null>(null);
  const [graphNodes, setGraphNodes] = useState<GraphNode[]>([]);
  const [graphEdges, setGraphEdges] = useState<GraphEdge[]>([]);
  const [highlightedNodes, setHighlightedNodes] = useState<number[]>([]);
  const [traversalType, setTraversalType] = useState<TraversalType>('inorder');
  const [isAnimating, setIsAnimating] = useState(false);

  // BST Functions
  const insertNode = (root: TreeNode | null, value: number, x = 250, y = 50, offset = 120): TreeNode => {
    if (!root) {
      return { value, x, y, left: null, right: null };
    }

    if (value < root.value) {
      root.left = insertNode(root.left, value, x - offset, y + 80, offset / 2);
    } else if (value > root.value) {
      root.right = insertNode(root.right, value, x + offset, y + 80, offset / 2);
    }

    return root;
  };

  const addToTree = () => {
    const value = parseInt(inputValue);
    if (!isNaN(value)) {
      setTree(insertNode(tree, value));
      setInputValue('');
    }
  };

  const resetTree = () => {
    setTree(null);
    setHighlightedNodes([]);
  };

  // Tree Traversals
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const inorderTraversal = async (node: TreeNode | null, highlighted: number[] = []): Promise<number[]> => {
    if (!node || !isAnimating) return highlighted;

    await inorderTraversal(node.left, highlighted);

    highlighted.push(node.value);
    setHighlightedNodes([...highlighted]);
    await sleep(500);

    await inorderTraversal(node.right, highlighted);

    return highlighted;
  };

  const preorderTraversal = async (node: TreeNode | null, highlighted: number[] = []): Promise<number[]> => {
    if (!node || !isAnimating) return highlighted;

    highlighted.push(node.value);
    setHighlightedNodes([...highlighted]);
    await sleep(500);

    await preorderTraversal(node.left, highlighted);
    await preorderTraversal(node.right, highlighted);

    return highlighted;
  };

  const postorderTraversal = async (node: TreeNode | null, highlighted: number[] = []): Promise<number[]> => {
    if (!node || !isAnimating) return highlighted;

    await postorderTraversal(node.left, highlighted);
    await postorderTraversal(node.right, highlighted);

    highlighted.push(node.value);
    setHighlightedNodes([...highlighted]);
    await sleep(500);

    return highlighted;
  };

  const startTraversal = async () => {
    setIsAnimating(true);
    setHighlightedNodes([]);

    if (structureType === 'bst' && tree) {
      if (traversalType === 'inorder') await inorderTraversal(tree);
      else if (traversalType === 'preorder') await preorderTraversal(tree);
      else if (traversalType === 'postorder') await postorderTraversal(tree);
    } else if (structureType === 'graph') {
      if (traversalType === 'bfs') await bfsTraversal();
      else if (traversalType === 'dfs') await dfsTraversal();
    }

    setIsAnimating(false);
  };

  // Graph Functions
  const addGraphNode = () => {
    const id = graphNodes.length;
    const angle = (id * 2 * Math.PI) / 8;
    const x = 250 + Math.cos(angle) * 120;
    const y = 200 + Math.sin(angle) * 120;

    setGraphNodes([...graphNodes, { id, x, y, label: `N${id}` }]);
    setInputValue('');
  };

  const addGraphEdge = (from: number, to: number) => {
    if (!graphEdges.find(e => e.from === from && e.to === to)) {
      setGraphEdges([...graphEdges, { from, to }]);
    }
  };

  const resetGraph = () => {
    setGraphNodes([]);
    setGraphEdges([]);
    setHighlightedNodes([]);
  };

  const bfsTraversal = async () => {
    if (graphNodes.length === 0) return;

    const visited = new Set<number>();
    const queue = [graphNodes[0].id];
    const highlighted: number[] = [];

    while (queue.length > 0 && isAnimating) {
      const nodeId = queue.shift()!;

      if (visited.has(nodeId)) continue;
      visited.add(nodeId);

      highlighted.push(nodeId);
      setHighlightedNodes([...highlighted]);
      await sleep(600);

      const neighbors = graphEdges
        .filter(e => e.from === nodeId)
        .map(e => e.to);

      queue.push(...neighbors);
    }
  };

  const dfsTraversal = async () => {
    if (graphNodes.length === 0) return;

    const visited = new Set<number>();
    const highlighted: number[] = [];

    const dfs = async (nodeId: number) => {
      if (visited.has(nodeId) || !isAnimating) return;

      visited.add(nodeId);
      highlighted.push(nodeId);
      setHighlightedNodes([...highlighted]);
      await sleep(600);

      const neighbors = graphEdges
        .filter(e => e.from === nodeId)
        .map(e => e.to);

      for (const neighbor of neighbors) {
        await dfs(neighbor);
      }
    };

    await dfs(graphNodes[0].id);
  };

  // Render Tree Nodes Recursively
  const renderTreeNodes = (node: TreeNode | null): JSX.Element[] => {
    if (!node) return [];

    const elements: JSX.Element[] = [];

    // Draw connections
    if (node.left) {
      elements.push(
        <line
          key={`line-l-${node.value}`}
          x1={node.x}
          y1={node.y}
          x2={node.left.x}
          y2={node.left.y}
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.3"
        />
      );
    }
    if (node.right) {
      elements.push(
        <line
          key={`line-r-${node.value}`}
          x1={node.x}
          y1={node.y}
          x2={node.right.x}
          y2={node.right.y}
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.3"
        />
      );
    }

    // Add child nodes
    if (node.left) elements.push(...renderTreeNodes(node.left));
    if (node.right) elements.push(...renderTreeNodes(node.right));

    // Draw current node
    const isHighlighted = highlightedNodes.includes(node.value);
    elements.push(
      <g key={`node-${node.value}`}>
        <circle
          cx={node.x}
          cy={node.y}
          r="24"
          fill={isHighlighted ? '#10b981' : '#667eea'}
          stroke="white"
          strokeWidth="3"
        />
        <text
          x={node.x}
          y={node.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          {node.value}
        </text>
      </g>
    );

    return elements;
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold mb-2">🌳 Playground de Estruturas de Dados</h3>
        <p className="text-sm text-muted-foreground">
          Construa e explore árvores binárias e grafos de forma interativa
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <Select value={structureType} onValueChange={(v) => setStructureType(v as StructureType)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bst">Árvore Binária de Busca</SelectItem>
            <SelectItem value="graph">Grafo</SelectItem>
          </SelectContent>
        </Select>

        {structureType === 'bst' && (
          <>
            <Input
              type="number"
              placeholder="Valor do nó"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addToTree()}
              className="w-32"
            />
            <Button onClick={addToTree} className="gap-2" size="sm">
              <Plus className="w-4 h-4" />
              Adicionar
            </Button>
            <Button onClick={resetTree} variant="outline" size="sm" className="gap-2">
              <Trash2 className="w-4 h-4" />
              Limpar
            </Button>
          </>
        )}

        {structureType === 'graph' && (
          <>
            <Button onClick={addGraphNode} className="gap-2" size="sm">
              <Plus className="w-4 h-4" />
              Adicionar Nó
            </Button>
            <Button onClick={resetGraph} variant="outline" size="sm" className="gap-2">
              <Trash2 className="w-4 h-4" />
              Limpar
            </Button>
          </>
        )}
      </div>

      {/* Traversal Controls */}
      <div className="flex gap-4 items-center">
        <Select value={traversalType} onValueChange={(v) => setTraversalType(v as TraversalType)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {structureType === 'bst' ? (
              <>
                <SelectItem value="inorder">In-Order</SelectItem>
                <SelectItem value="preorder">Pre-Order</SelectItem>
                <SelectItem value="postorder">Post-Order</SelectItem>
              </>
            ) : (
              <>
                <SelectItem value="bfs">BFS (Largura)</SelectItem>
                <SelectItem value="dfs">DFS (Profundidade)</SelectItem>
              </>
            )}
          </SelectContent>
        </Select>

        <Button onClick={startTraversal} disabled={isAnimating} className="gap-2" size="sm">
          <Play className="w-4 h-4" />
          {isAnimating ? 'Percorrendo...' : 'Percorrer'}
        </Button>

        <Button
          onClick={() => {
            setIsAnimating(false);
            setHighlightedNodes([]);
          }}
          disabled={!isAnimating}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Parar
        </Button>
      </div>

      {/* Visualization */}
      <div className="bg-muted/30 rounded-lg p-6 min-h-[400px]">
        <svg width="100%" height="400" className="text-muted-foreground">
          {structureType === 'bst' ? (
            tree && renderTreeNodes(tree)
          ) : (
            <>
              {/* Graph Edges */}
              {graphEdges.map((edge, idx) => {
                const fromNode = graphNodes.find(n => n.id === edge.from);
                const toNode = graphNodes.find(n => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                return (
                  <g key={idx}>
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="currentColor"
                      strokeWidth="2"
                      opacity="0.3"
                      markerEnd="url(#arrowhead)"
                    />
                  </g>
                );
              })}

              {/* Arrow marker definition */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="currentColor" opacity="0.3" />
                </marker>
              </defs>

              {/* Graph Nodes */}
              {graphNodes.map((node) => {
                const isHighlighted = highlightedNodes.includes(node.id);
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="28"
                      fill={isHighlighted ? '#10b981' : '#667eea'}
                      stroke="white"
                      strokeWidth="3"
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        const from = highlightedNodes[highlightedNodes.length - 1];
                        if (from !== undefined && from !== node.id) {
                          addGraphEdge(from, node.id);
                          setHighlightedNodes([]);
                        } else {
                          setHighlightedNodes([node.id]);
                        }
                      }}
                    />
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ pointerEvents: 'none' }}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Instructions */}
      <div className="bg-muted/50 rounded-lg p-4 text-sm">
        <h4 className="font-bold mb-2">📖 Como usar:</h4>
        <ul className="space-y-1 text-muted-foreground">
          {structureType === 'bst' ? (
            <>
              <li>• Digite um número e clique em "Adicionar" para inserir na árvore</li>
              <li>• Escolha um tipo de percurso (In-Order, Pre-Order, Post-Order)</li>
              <li>• Clique em "Percorrer" para visualizar a animação</li>
              <li>• In-Order: Esquerda → Raiz → Direita (ordem crescente)</li>
            </>
          ) : (
            <>
              <li>• Clique em "Adicionar Nó" para criar nós no grafo</li>
              <li>• Clique em um nó e depois em outro para criar uma aresta</li>
              <li>• Escolha BFS (largura) ou DFS (profundidade)</li>
              <li>• Clique em "Percorrer" para visualizar a busca</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};
