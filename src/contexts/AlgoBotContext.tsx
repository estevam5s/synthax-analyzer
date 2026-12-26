import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  codeExample?: string;
  complexity?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

interface AlgoBotContextType {
  isOpen: boolean;
  toggleBot: () => void;
  openBot: () => void;
  closeBot: () => void;
  currentConversation: Conversation | null;
  conversations: Conversation[];
  sendMessage: (content: string) => void;
  createNewConversation: () => void;
  loadConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  clearHistory: () => void;
}

const AlgoBotContext = createContext<AlgoBotContextType | undefined>(undefined);

export const AlgoBotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('algobot_conversations');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Converter strings de data de volta para objetos Date
      return parsed.map((conv: any) => ({
        ...conv,
        createdAt: new Date(conv.createdAt),
        updatedAt: new Date(conv.updatedAt),
        messages: conv.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        })),
      }));
    }
    return [];
  });
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);

  // Salvar conversas no localStorage
  useEffect(() => {
    localStorage.setItem('algobot_conversations', JSON.stringify(conversations));
  }, [conversations]);

  const toggleBot = () => setIsOpen(!isOpen);
  const openBot = () => setIsOpen(true);
  const closeBot = () => setIsOpen(false);

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'Nova Conversa',
      messages: [
        {
          id: Date.now().toString(),
          type: 'bot',
          content: '👋 Olá! Sou o **AlgoBot**, seu assistente especializado em complexidade de algoritmos!\n\nPosso ajudá-lo com:\n• Análise de complexidade (Big O, Omega, Theta)\n• Explicações de algoritmos\n• Exercícios práticos\n• Otimização de código\n• Estruturas de dados\n\nComo posso ajudá-lo hoje?',
          timestamp: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setConversations([newConv, ...conversations]);
    setCurrentConversation(newConv);
  };

  const loadConversation = (id: string) => {
    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      setCurrentConversation(conv);
    }
  };

  const deleteConversation = (id: string) => {
    setConversations(conversations.filter((c) => c.id !== id));
    if (currentConversation?.id === id) {
      setCurrentConversation(null);
    }
  };

  const clearHistory = () => {
    setConversations([]);
    setCurrentConversation(null);
    localStorage.removeItem('algobot_conversations');
  };

  const sendMessage = (content: string) => {
    if (!currentConversation) {
      createNewConversation();
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
    };

    // Atualizar conversa atual com mensagem do usuário
    const updatedConv = {
      ...currentConversation,
      messages: [...currentConversation.messages, userMessage],
      updatedAt: new Date(),
      title: currentConversation.messages.length === 1 ? content.slice(0, 50) : currentConversation.title,
    };

    setCurrentConversation(updatedConv);
    setConversations(conversations.map((c) => (c.id === updatedConv.id ? updatedConv : c)));

    // Simular resposta do bot
    setTimeout(() => {
      const botResponse = generateBotResponse(content);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse.content,
        timestamp: new Date(),
        codeExample: botResponse.codeExample,
        complexity: botResponse.complexity,
      };

      const finalConv = {
        ...updatedConv,
        messages: [...updatedConv.messages, botMessage],
        updatedAt: new Date(),
      };

      setCurrentConversation(finalConv);
      setConversations(conversations.map((c) => (c.id === finalConv.id ? finalConv : c)));
    }, 1000);
  };

  return (
    <AlgoBotContext.Provider
      value={{
        isOpen,
        toggleBot,
        openBot,
        closeBot,
        currentConversation,
        conversations,
        sendMessage,
        createNewConversation,
        loadConversation,
        deleteConversation,
        clearHistory,
      }}
    >
      {children}
    </AlgoBotContext.Provider>
  );
};

export const useAlgoBot = () => {
  const context = useContext(AlgoBotContext);
  if (context === undefined) {
    throw new Error('useAlgoBot must be used within an AlgoBotProvider');
  }
  return context;
};

// Função para gerar respostas do bot (IA simulada)
function generateBotResponse(userMessage: string): { content: string; codeExample?: string; complexity?: string } {
  const lowerMsg = userMessage.toLowerCase();

  // Detecção de intenções
  if (lowerMsg.includes('bubble sort') || lowerMsg.includes('bubblesort')) {
    return {
      content: '**Bubble Sort** é um algoritmo de ordenação simples que percorre a lista repetidamente, comparando elementos adjacentes e trocando-os se estiverem na ordem errada.\n\n**Complexidade:**\n• Melhor caso: O(n) - quando já está ordenado\n• Caso médio: O(n²)\n• Pior caso: O(n²)\n• Espaço: O(1)',
      codeExample: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      complexity: 'O(n²)',
    };
  }

  if (lowerMsg.includes('quick sort') || lowerMsg.includes('quicksort')) {
    return {
      content: '**Quick Sort** usa a estratégia "dividir para conquistar", escolhendo um pivô e particionando o array.\n\n**Complexidade:**\n• Melhor caso: O(n log n)\n• Caso médio: O(n log n)\n• Pior caso: O(n²) - pivô mal escolhido\n• Espaço: O(log n)',
      codeExample: `function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);

  return [...quickSort(left), ...middle, ...quickSort(right)];
}`,
      complexity: 'O(n log n)',
    };
  }

  if (lowerMsg.includes('binary search') || lowerMsg.includes('busca binária')) {
    return {
      content: '**Binary Search** busca elementos em um array **ordenado** dividindo repetidamente o espaço de busca pela metade.\n\n**Complexidade:**\n• Melhor caso: O(1)\n• Caso médio: O(log n)\n• Pior caso: O(log n)\n• Espaço: O(1)',
      codeExample: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}`,
      complexity: 'O(log n)',
    };
  }

  if (lowerMsg.includes('big o') || lowerMsg.includes('notação') || lowerMsg.includes('complexidade')) {
    return {
      content: '**Notação Big O** descreve o comportamento assintótico de algoritmos.\n\n**Complexidades Comuns:**\n• **O(1)** - Constante: acesso a array\n• **O(log n)** - Logarítmica: binary search\n• **O(n)** - Linear: loop simples\n• **O(n log n)** - Linearítmica: merge sort\n• **O(n²)** - Quadrática: loops aninhados\n• **O(2ⁿ)** - Exponencial: Fibonacci recursivo\n• **O(n!)** - Fatorial: permutações\n\n📊 Ordenadas do melhor para pior: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
    };
  }

  if (lowerMsg.includes('exercício') || lowerMsg.includes('exercicio') || lowerMsg.includes('praticar')) {
    return {
      content: '🎯 **Exercício de Complexidade**\n\nAnalise este código e determine sua complexidade:\n\n```javascript\nfunction exemplo(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = i; j < arr.length; j++) {\n      console.log(arr[i], arr[j]);\n    }\n  }\n}\n```\n\n**Pergunta:** Qual é a complexidade de tempo deste algoritmo?\n\nA) O(n)\nB) O(n log n)\nC) O(n²)\nD) O(2ⁿ)\n\n💡 *Dica: Conte quantas vezes o console.log é executado*',
      codeExample: `function exemplo(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}`,
    };
  }

  if (lowerMsg.includes('fibonacci')) {
    return {
      content: '**Fibonacci** pode ser implementado de várias formas com diferentes complexidades:\n\n**Recursivo simples:** O(2ⁿ) - muito lento!\n**Com memoização:** O(n)\n**Iterativo:** O(n)\n**Com fórmula:** O(1)',
      codeExample: `// Iterativo - O(n)
function fibonacci(n) {
  if (n <= 1) return n;

  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}`,
      complexity: 'O(n)',
    };
  }

  if (lowerMsg.includes('merge sort')) {
    return {
      content: '**Merge Sort** divide o array recursivamente e mescla as partes ordenadas.\n\n**Complexidade:**\n• Melhor caso: O(n log n)\n• Caso médio: O(n log n)\n• Pior caso: O(n log n)\n• Espaço: O(n) - precisa de array auxiliar',
      codeExample: `function mergeSort(arr) {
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
    if (left[i] < right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
      complexity: 'O(n log n)',
    };
  }

  if (lowerMsg.includes('hash') || lowerMsg.includes('tabela')) {
    return {
      content: '**Hash Tables** (Map/Object em JS) oferecem acesso extremamente rápido.\n\n**Complexidade:**\n• Inserção: O(1) médio\n• Busca: O(1) médio\n• Remoção: O(1) médio\n• Pior caso: O(n) - colisões\n\n✨ Ideal para lookups rápidos!',
      codeExample: `// Exemplo de uso
const map = new Map();

// O(1) - inserção
map.set('chave', 'valor');

// O(1) - busca
const valor = map.get('chave');

// O(1) - verificação
const existe = map.has('chave');`,
      complexity: 'O(1)',
    };
  }

  // Resposta genérica
  return {
    content: `Entendo que você está interessado em "${userMessage}".\n\nPosso ajudá-lo com:\n\n📚 **Conceitos:**\n• Big O, Omega e Theta\n• Análise de complexidade\n• Estruturas de dados\n\n🔍 **Algoritmos:**\n• Ordenação (Bubble, Quick, Merge, etc.)\n• Busca (Linear, Binary)\n• Recursão e Iteração\n\n💪 **Exercícios:**\nDigite "exercício" para praticar!\n\nPor favor, seja mais específico ou escolha um tópico acima!`,
  };
}
