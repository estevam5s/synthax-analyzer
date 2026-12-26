import { useState } from 'react';
import Layout from '../../components/common/Layout';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Code2,
  CheckCircle,
  XCircle,
  Play,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react';

interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'facil' | 'medio' | 'dificil';
  expectedComplexity: string;
  testCases: {input: any; expected: any}[];
  starterCode: string;
  solution?: string;
}

const exercises: Exercise[] = [
  {
    id: '1',
    title: 'Soma de Array',
    description: 'Implemente uma função que some todos os elementos de um array. Complexidade esperada: O(n)',
    difficulty: 'facil',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: [1, 2, 3, 4, 5], expected: 15 },
      { input: [10, 20, 30], expected: 60 },
      { input: [-1, 1, -2, 2], expected: 0 },
    ],
    starterCode: `function somaArray(arr) {
  // Seu código aqui

}`,
  },
  {
    id: '2',
    title: 'Buscar Elemento',
    description: 'Encontre um elemento em um array. Complexidade esperada: O(n)',
    difficulty: 'facil',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: { arr: [1, 2, 3, 4, 5], target: 3 }, expected: 2 },
      { input: { arr: [10, 20, 30], target: 20 }, expected: 1 },
      { input: { arr: [1, 2, 3], target: 5 }, expected: -1 },
    ],
    starterCode: `function buscarElemento(arr, target) {
  // Retorne o índice do elemento ou -1 se não encontrado

}`,
  },
  {
    id: '3',
    title: 'Remover Duplicatas',
    description: 'Remova elementos duplicados de um array. Complexidade esperada: O(n)',
    difficulty: 'medio',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: [1, 2, 2, 3, 4, 4, 5], expected: [1, 2, 3, 4, 5] },
      { input: [1, 1, 1, 1], expected: [1] },
      { input: [1, 2, 3], expected: [1, 2, 3] },
    ],
    starterCode: `function removerDuplicatas(arr) {
  // Retorne um array sem duplicatas

}`,
  },
  {
    id: '4',
    title: 'Palíndromo',
    description: 'Verifique se uma string é um palíndromo. Complexidade esperada: O(n)',
    difficulty: 'facil',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: 'arara', expected: true },
      { input: 'hello', expected: false },
      { input: 'a', expected: true },
    ],
    starterCode: `function ehPalindromo(str) {
  // Retorne true se for palíndromo, false caso contrário

}`,
  },
  {
    id: '5',
    title: 'Fibonacci Otimizado',
    description: 'Calcule o n-ésimo número de Fibonacci de forma eficiente. Complexidade esperada: O(n)',
    difficulty: 'medio',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: 0, expected: 0 },
      { input: 1, expected: 1 },
      { input: 10, expected: 55 },
    ],
    starterCode: `function fibonacci(n) {
  // Use programação dinâmica para O(n)

}`,
  },
  {
    id: '6',
    title: 'Dois Números que Somam',
    description: 'Encontre dois números em um array que somem um valor alvo. Complexidade esperada: O(n)',
    difficulty: 'medio',
    expectedComplexity: 'O(n)',
    testCases: [
      { input: { arr: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
      { input: { arr: [3, 2, 4], target: 6 }, expected: [1, 2] },
    ],
    starterCode: `function doisNumerosSomam(arr, target) {
  // Retorne os índices dos dois números

}`,
  },
];

export default function ExercisesPage() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [code, setCode] = useState('');
  const [testResults, setTestResults] = useState<any[]>([]);
  const [running, setRunning] = useState(false);

  const handleSelectExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setCode(exercise.starterCode);
    setTestResults([]);
  };

  const handleRunTests = () => {
    if (!selectedExercise) return;

    setRunning(true);
    const results: any[] = [];

    try {
      // Executar código
      const func = new Function('return ' + code)();

      selectedExercise.testCases.forEach((testCase, index) => {
        try {
          let result;
          if (typeof testCase.input === 'object' && !Array.isArray(testCase.input)) {
            result = func(...Object.values(testCase.input));
          } else {
            result = func(testCase.input);
          }

          const passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
          results.push({
            index,
            passed,
            input: testCase.input,
            expected: testCase.expected,
            got: result,
          });
        } catch (error: any) {
          results.push({
            index,
            passed: false,
            input: testCase.input,
            expected: testCase.expected,
            error: error.message,
          });
        }
      });

      setTestResults(results);
    } catch (error: any) {
      alert('Erro ao executar código: ' + error.message);
    } finally {
      setRunning(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'facil':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400';
      case 'medio':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400';
      case 'dificil':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
    }
  };

  const allTestsPassed = testResults.length > 0 && testResults.every((r) => r.passed);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            Exercícios Práticos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Pratique algoritmos e teste suas soluções
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de Exercícios */}
          <div className="space-y-4">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              Exercícios Disponíveis
            </h2>

            {exercises.map((exercise) => (
              <button
                key={exercise.id}
                onClick={() => handleSelectExercise(exercise)}
                className={`w-full text-left bg-white dark:bg-gray-800 rounded-lg shadow p-4 border transition ${
                  selectedExercise?.id === exercise.id
                    ? 'border-blue-500 ring-2 ring-blue-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {exercise.title}
                  </h3>
                  <span
                    className={`text-xs px-2 py-1 rounded capitalize ${getDifficultyColor(
                      exercise.difficulty
                    )}`}
                  >
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {exercise.description}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 font-mono">
                  Complexidade: {exercise.expectedComplexity}
                </p>
              </button>
            ))}
          </div>

          {/* Editor e Testes */}
          <div className="lg:col-span-2 space-y-4">
            {selectedExercise ? (
              <>
                {/* Descrição */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700">
                  <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                    {selectedExercise.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    {selectedExercise.description}
                  </p>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm px-3 py-1 rounded capitalize ${getDifficultyColor(
                        selectedExercise.difficulty
                      )}`}
                    >
                      {selectedExercise.difficulty}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                      Complexidade Esperada: {selectedExercise.expectedComplexity}
                    </span>
                  </div>
                </div>

                {/* Editor */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Seu Código
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCode(selectedExercise.starterCode)}
                        className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded transition"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Resetar
                      </button>
                      <button
                        onClick={handleRunTests}
                        disabled={running}
                        className="flex items-center gap-2 px-4 py-1 text-sm bg-green-600 hover:bg-green-700 text-white rounded transition disabled:opacity-50"
                      >
                        <Play className="w-4 h-4" />
                        {running ? 'Executando...' : 'Executar Testes'}
                      </button>
                    </div>
                  </div>
                  <CodeMirror
                    value={code}
                    height="300px"
                    theme={oneDark}
                    extensions={[javascript()]}
                    onChange={(value) => setCode(value)}
                    className="text-sm"
                  />
                </div>

                {/* Resultados */}
                {testResults.length > 0 && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                        Resultados dos Testes
                      </h3>
                      {allTestsPassed && (
                        <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                          <Trophy className="w-5 h-5" />
                          <span className="font-medium">Todos os testes passaram!</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {testResults.map((result) => (
                        <div
                          key={result.index}
                          className={`p-3 rounded-lg border ${
                            result.passed
                              ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                              : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {result.passed ? (
                              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                            )}
                            <span className="font-medium text-gray-900 dark:text-white">
                              Teste {result.index + 1}
                            </span>
                          </div>
                          <div className="text-sm space-y-1">
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>Entrada:</strong> {JSON.stringify(result.input)}
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              <strong>Esperado:</strong> {JSON.stringify(result.expected)}
                            </p>
                            {result.error ? (
                              <p className="text-red-700 dark:text-red-400">
                                <strong>Erro:</strong> {result.error}
                              </p>
                            ) : (
                              <p className="text-gray-700 dark:text-gray-300">
                                <strong>Obtido:</strong> {JSON.stringify(result.got)}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 border border-gray-200 dark:border-gray-700 text-center">
                <Code2 className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Selecione um Exercício
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Escolha um exercício da lista à esquerda para começar
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
