import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Play, Clock, Cpu, RotateCcw } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

interface CodeExample {
  name: string;
  code: string;
  complexity: string;
  description: string;
}

const codeExamples: Record<Language, CodeExample[]> = {
  javascript: [
    {
      name: 'Bubble Sort',
      complexity: 'O(n²)',
      description: 'Algoritmo simples de ordenação por comparação',
      code: `function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Troca elementos
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr;
}

// Teste
const array = [64, 34, 25, 12, 22, 11, 90];
console.log('Original:', array);
console.log('Ordenado:', bubbleSort([...array]));`,
    },
    {
      name: 'Binary Search',
      complexity: 'O(log n)',
      description: 'Busca eficiente em arrays ordenados',
      code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// Teste
const sortedArray = [11, 12, 22, 25, 34, 64, 90];
const target = 25;
const result = binarySearch(sortedArray, target);
console.log(\`Elemento \${target} encontrado no índice: \${result}\`);`,
    },
    {
      name: 'Fibonacci (Recursivo)',
      complexity: 'O(2ⁿ)',
      description: 'Cálculo recursivo de Fibonacci',
      code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Teste
console.log('Fibonacci(10):', fibonacci(10));
console.log('Fibonacci(15):', fibonacci(15));`,
    },
  ],
  python: [
    {
      name: 'Bubble Sort',
      complexity: 'O(n²)',
      description: 'Algoritmo simples de ordenação',
      code: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                # Troca elementos
                arr[j], arr[j + 1] = arr[j + 1], arr[j]

    return arr

# Teste
array = [64, 34, 25, 12, 22, 11, 90]
print('Original:', array)
print('Ordenado:', bubble_sort(array.copy()))`,
    },
    {
      name: 'Quick Sort',
      complexity: 'O(n log n)',
      description: 'Algoritmo eficiente de divisão e conquista',
      code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)

# Teste
array = [64, 34, 25, 12, 22, 11, 90]
print('Original:', array)
print('Ordenado:', quick_sort(array))`,
    },
  ],
  java: [
    {
      name: 'Bubble Sort',
      complexity: 'O(n²)',
      description: 'Implementação em Java',
      code: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;

        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Troca elementos
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    public static void main(String[] args) {
        int[] array = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Original: " + Arrays.toString(array));
        bubbleSort(array);
        System.out.println("Ordenado: " + Arrays.toString(array));
    }
}`,
    },
    {
      name: 'Binary Search',
      complexity: 'O(log n)',
      description: 'Busca binária eficiente',
      code: `public class BinarySearch {
    public static int binarySearch(int[] arr, int target) {
        int left = 0;
        int right = arr.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        int[] array = {11, 12, 22, 25, 34, 64, 90};
        int target = 25;
        int result = binarySearch(array, target);
        System.out.println("Elemento encontrado no índice: " + result);
    }
}`,
    },
  ],
  cpp: [
    {
      name: 'Bubble Sort',
      complexity: 'O(n²)',
      description: 'Implementação em C++',
      code: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Troca elementos
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

int main() {
    vector<int> array = {64, 34, 25, 12, 22, 11, 90};

    cout << "Original: ";
    for (int num : array) cout << num << " ";

    bubbleSort(array);

    cout << "\\nOrdenado: ";
    for (int num : array) cout << num << " ";

    return 0;
}`,
    },
    {
      name: 'Quick Sort',
      complexity: 'O(n log n)',
      description: 'Quick Sort otimizado em C++',
      code: `#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }

    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    vector<int> array = {64, 34, 25, 12, 22, 11, 90};
    quickSort(array, 0, array.size() - 1);

    for (int num : array) cout << num << " ";

    return 0;
}`,
    },
  ],
};

export const CodeExecutor = () => {
  const [language, setLanguage] = useState<Language>('javascript');
  const [selectedExample, setSelectedExample] = useState(0);
  const [output, setOutput] = useState<string>('');
  const [executionTime, setExecutionTime] = useState<number>(0);
  const [memoryUsed, setMemoryUsed] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [code, setCode] = useState(codeExamples.javascript[0].code);

  const languageConfig = {
    javascript: { name: 'JavaScript', icon: '🟨', multiplier: 1.5 },
    python: { name: 'Python', icon: '🐍', multiplier: 2.0 },
    java: { name: 'Java', icon: '☕', multiplier: 1.2 },
    cpp: { name: 'C++', icon: '⚡', multiplier: 1.0 },
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setSelectedExample(0);
    setCode(codeExamples[newLang][0].code);
    setOutput('');
  };

  const handleExampleChange = (index: number) => {
    setSelectedExample(index);
    setCode(codeExamples[language][index].code);
    setOutput('');
  };

  const executeCode = () => {
    setIsRunning(true);
    setOutput('Executando código...\n');

    // Simular execução com delay
    setTimeout(() => {
      const example = codeExamples[language][selectedExample];

      // Simular tempo de execução baseado na complexidade e linguagem
      const baseTime = example.complexity.includes('n²') ? 15 :
                       example.complexity.includes('n log n') ? 8 :
                       example.complexity.includes('log n') ? 3 :
                       example.complexity.includes('2ⁿ') ? 25 : 5;

      const time = (baseTime * languageConfig[language].multiplier).toFixed(2);
      const memory = (Math.random() * 10 + 5).toFixed(2);

      setExecutionTime(parseFloat(time));
      setMemoryUsed(parseFloat(memory));

      // Gerar output simulado
      let simulatedOutput = '';

      if (example.name.includes('Sort')) {
        simulatedOutput = `Original: [64, 34, 25, 12, 22, 11, 90]\nOrdenado: [11, 12, 22, 25, 34, 64, 90]\n\n✅ Execução concluída com sucesso!`;
      } else if (example.name.includes('Binary Search')) {
        simulatedOutput = `Elemento 25 encontrado no índice: 3\n\n✅ Execução concluída com sucesso!`;
      } else if (example.name.includes('Fibonacci')) {
        simulatedOutput = `Fibonacci(10): 55\nFibonacci(15): 610\n\n✅ Execução concluída com sucesso!`;
      } else {
        simulatedOutput = `✅ Código executado com sucesso!\n\nComplexidade: ${example.complexity}`;
      }

      setOutput(simulatedOutput);
      setIsRunning(false);
    }, 1500);
  };

  const resetCode = () => {
    setCode(codeExamples[language][selectedExample].code);
    setOutput('');
    setExecutionTime(0);
    setMemoryUsed(0);
  };

  const currentExample = codeExamples[language][selectedExample];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold mb-2">💻 Executor de Código Interativo</h3>
        <p className="text-sm text-muted-foreground">
          Execute e compare algoritmos em diferentes linguagens
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <Select value={language} onValueChange={(v) => handleLanguageChange(v as Language)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(languageConfig).map(([key, { name, icon }]) => (
              <SelectItem key={key} value={key}>
                {icon} {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedExample.toString()} onValueChange={(v) => handleExampleChange(parseInt(v))}>
          <SelectTrigger className="w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {codeExamples[language].map((example, idx) => (
              <SelectItem key={idx} value={idx.toString()}>
                {example.name} - {example.complexity}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button onClick={executeCode} disabled={isRunning} className="gap-2">
          <Play className="w-4 h-4" />
          {isRunning ? 'Executando...' : 'Executar'}
        </Button>

        <Button onClick={resetCode} variant="outline" className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Resetar
        </Button>
      </div>

      {/* Algorithm Info */}
      <Card className="p-4 bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <div className="text-2xl">{languageConfig[language].icon}</div>
          <div className="flex-1">
            <h4 className="font-bold mb-1">{currentExample.name}</h4>
            <p className="text-sm text-muted-foreground mb-2">{currentExample.description}</p>
            <div className="flex gap-4 text-sm">
              <span className="font-medium">
                Complexidade: <span className="text-primary font-bold">{currentExample.complexity}</span>
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Code Editor */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm">Código</h4>
            <span className="text-xs text-muted-foreground">{languageConfig[language].name}</span>
          </div>
          <div className="rounded-lg overflow-hidden border border-border">
            <SyntaxHighlighter
              language={language}
              style={dracula}
              customStyle={{
                margin: 0,
                padding: '16px',
                fontSize: '13px',
                lineHeight: '1.5',
                maxHeight: '400px',
              }}
              showLineNumbers
            >
              {code}
            </SyntaxHighlighter>
          </div>
        </div>

        <div className="space-y-4">
          {/* Output */}
          <div>
            <h4 className="font-semibold text-sm mb-2">Saída do Console</h4>
            <div className="bg-black/90 text-green-400 rounded-lg p-4 font-mono text-sm min-h-[200px] max-h-[200px] overflow-y-auto">
              {output || '// Aguardando execução...'}
            </div>
          </div>

          {/* Performance Metrics */}
          {executionTime > 0 && (
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Tempo de Execução</p>
                    <p className="text-lg font-bold">{executionTime}ms</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Memória Usada</p>
                    <p className="text-lg font-bold">{memoryUsed}MB</p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="bg-muted/50 rounded-lg p-4 text-sm">
        <h4 className="font-bold mb-2">⚡ Sobre a Execução:</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Este é um ambiente simulado para fins educacionais</li>
          <li>• Os tempos são aproximados e baseados na complexidade do algoritmo</li>
          <li>• {languageConfig[language].name} tem multiplicador de ~{languageConfig[language].multiplier}x em performance</li>
          <li>• Experimente editar o código e executar novamente!</li>
        </ul>
      </div>
    </div>
  );
};
