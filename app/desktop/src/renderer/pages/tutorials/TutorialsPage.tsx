import { useState } from 'react';
import Layout from '../../components/common/Layout';
import {
  BookOpen,
  Code2,
  Play,
  ChevronRight,
  Clock,
  Award,
  CheckCircle,
} from 'lucide-react';

interface Tutorial {
  id: string;
  title: string;
  description: string;
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  duration: string;
  topics: string[];
  completed?: boolean;
}

const tutorials: Tutorial[] = [
  {
    id: '1',
    title: 'Introdução à Notação Big-O',
    description: 'Aprenda os fundamentos da análise de complexidade e como medir a eficiência de algoritmos.',
    difficulty: 'iniciante',
    duration: '30 min',
    topics: ['Big-O', 'Complexidade', 'Fundamentos'],
  },
  {
    id: '2',
    title: 'Complexidade O(1) - Tempo Constante',
    description: 'Entenda algoritmos que executam em tempo constante, independente do tamanho da entrada.',
    difficulty: 'iniciante',
    duration: '20 min',
    topics: ['O(1)', 'Tempo Constante', 'Acesso Direto'],
  },
  {
    id: '3',
    title: 'Complexidade O(log n) - Logarítmica',
    description: 'Explore algoritmos logarítmicos como busca binária e árvores balanceadas.',
    difficulty: 'intermediario',
    duration: '45 min',
    topics: ['O(log n)', 'Busca Binária', 'Dividir e Conquistar'],
  },
  {
    id: '4',
    title: 'Complexidade O(n) - Linear',
    description: 'Aprenda sobre algoritmos lineares e quando usar loops simples.',
    difficulty: 'iniciante',
    duration: '35 min',
    topics: ['O(n)', 'Linear', 'Loops'],
  },
  {
    id: '5',
    title: 'Complexidade O(n log n) - Linearítmica',
    description: 'Entenda algoritmos de ordenação eficientes como Merge Sort e Quick Sort.',
    difficulty: 'intermediario',
    duration: '60 min',
    topics: ['O(n log n)', 'Ordenação', 'Merge Sort', 'Quick Sort'],
  },
  {
    id: '6',
    title: 'Complexidade O(n²) - Quadrática',
    description: 'Explore algoritmos quadráticos e como evitá-los quando possível.',
    difficulty: 'intermediario',
    duration: '40 min',
    topics: ['O(n²)', 'Loops Aninhados', 'Bubble Sort'],
  },
  {
    id: '7',
    title: 'Complexidade O(2ⁿ) - Exponencial',
    description: 'Entenda problemas exponenciais e técnicas de otimização como memoização.',
    difficulty: 'avancado',
    duration: '75 min',
    topics: ['O(2ⁿ)', 'Recursão', 'Memoização', 'Fibonacci'],
  },
  {
    id: '8',
    title: 'Estruturas de Dados: Arrays e Listas',
    description: 'Domine as estruturas fundamentais e suas complexidades de operação.',
    difficulty: 'iniciante',
    duration: '50 min',
    topics: ['Arrays', 'Listas', 'Estruturas de Dados'],
  },
  {
    id: '9',
    title: 'Estruturas de Dados: Hash Tables',
    description: 'Aprenda sobre tabelas hash e como alcançar O(1) em buscas.',
    difficulty: 'intermediario',
    duration: '55 min',
    topics: ['Hash Table', 'O(1)', 'Colisões'],
  },
  {
    id: '10',
    title: 'Grafos: Introdução e Travessias',
    description: 'Explore grafos, DFS, BFS e suas aplicações práticas.',
    difficulty: 'avancado',
    duration: '90 min',
    topics: ['Grafos', 'DFS', 'BFS', 'Travessias'],
  },
  {
    id: '11',
    title: 'Árvores Binárias de Busca',
    description: 'Aprenda sobre BST, balanceamento e complexidades de operações.',
    difficulty: 'avancado',
    duration: '70 min',
    topics: ['BST', 'Árvores', 'Balanceamento'],
  },
  {
    id: '12',
    title: 'Otimização de Algoritmos',
    description: 'Técnicas avançadas para otimizar código e reduzir complexidade.',
    difficulty: 'avancado',
    duration: '80 min',
    topics: ['Otimização', 'Refatoração', 'Boas Práticas'],
  },
];

export default function TutorialsPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTutorials = tutorials.filter((tutorial) => {
    const matchesDifficulty =
      selectedDifficulty === 'all' || tutorial.difficulty === selectedDifficulty;
    const matchesSearch =
      tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.topics.some((topic) =>
        topic.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesDifficulty && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'iniciante':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'intermediario':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'avancado':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            Tutoriais de Algoritmos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Aprenda sobre complexidade algorítmica com tutoriais interativos
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">
                  {tutorials.length}
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-400">Tutoriais Disponíveis</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="text-2xl font-bold text-green-900 dark:text-green-300">
                  0/{tutorials.length}
                </p>
                <p className="text-sm text-green-700 dark:text-green-400">Completados</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              <div>
                <p className="text-2xl font-bold text-purple-900 dark:text-purple-300">12h</p>
                <p className="text-sm text-purple-700 dark:text-purple-400">Tempo Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Buscar tutoriais..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Difficulty Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedDifficulty('all')}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedDifficulty === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setSelectedDifficulty('iniciante')}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedDifficulty === 'iniciante'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Iniciante
              </button>
              <button
                onClick={() => setSelectedDifficulty('intermediario')}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedDifficulty === 'intermediario'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Intermediário
              </button>
              <button
                onClick={() => setSelectedDifficulty('avancado')}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedDifficulty === 'avancado'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Avançado
              </button>
            </div>
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTutorials.map((tutorial) => (
            <div
              key={tutorial.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span
                    className={`text-xs px-2 py-1 rounded-full border capitalize ${getDifficultyColor(
                      tutorial.difficulty
                    )}`}
                  >
                    {tutorial.difficulty}
                  </span>
                </div>
                {tutorial.completed && (
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                )}
              </div>

              {/* Title */}
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                {tutorial.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {tutorial.description}
              </p>

              {/* Topics */}
              <div className="flex flex-wrap gap-2 mb-4">
                {tutorial.topics.map((topic, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  {tutorial.duration}
                </div>
                <button className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition">
                  <Play className="w-4 h-4" />
                  <span className="text-sm font-medium">Iniciar</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTutorials.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Nenhum tutorial encontrado
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Tente ajustar os filtros ou buscar por outros termos
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
