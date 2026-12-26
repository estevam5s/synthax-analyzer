-- ========================================================
-- POPULAR SISTEMA COM CONTEÚDO DE ALGORITMOS
-- Execute este SQL no Supabase Dashboard > SQL Editor
-- ========================================================

-- Verificar se tabelas existem
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'aulas') THEN
    RAISE EXCEPTION 'ERRO: Tabela "aulas" não existe! Execute primeiro a migration: 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;
  RAISE NOTICE '✓ Tabelas encontradas. Iniciando...';
END $$;

-- Limpar dados antigos (se existirem)
DELETE FROM public.exercicios WHERE aula_id IN (SELECT id FROM public.aulas WHERE topico_id IN (SELECT id FROM public.topicos WHERE nome LIKE '%Big O%' OR nome LIKE '%Ordenação%' OR nome LIKE '%Busca%'));
DELETE FROM public.aulas WHERE topico_id IN (SELECT id FROM public.topicos WHERE nome LIKE '%Big O%' OR nome LIKE '%Ordenação%' OR nome LIKE '%Busca%');

-- ========================================================
-- AULAS DE BIG O NOTATION
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 1
('Introdução ao Big O Notation',
 'Fundamentos da análise de complexidade de algoritmos',
 E'# Introdução ao Big O\n\nBig O Notation é usada para descrever a eficiência de algoritmos.\n\n## Exemplos:\n- O(1): Constante\n- O(n): Linear\n- O(n²): Quadrática\n- O(log n): Logarítmica\n\n```python\ndef exemplo_on(array):\n    for item in array:  # O(n)\n        print(item)\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 30, 1, true),

-- Aula 2
('Complexidade O(1) - Constante',
 'Operações em tempo constante',
 E'# O(1) - Tempo Constante\n\n## Exemplos:\n```python\n# Acesso direto\narray[0]  # O(1)\n\n# Hash table\ndicionario[chave]  # O(1)\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 25, 2, true),

-- Aula 3
('Complexidade O(n) - Linear',
 'Algoritmos lineares',
 E'# O(n) - Linear\n\n```python\ndef busca_linear(array, alvo):\n    for x in array:  # O(n)\n        if x == alvo:\n            return True\n    return False\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 30, 3, true),

-- Aula 4
('Complexidade O(n²) - Quadrática',
 'Loops aninhados e crescimento quadrático',
 E'# O(n²) - Quadrática\n\n```python\ndef bubble_sort(array):\n    for i in range(len(array)):\n        for j in range(len(array)-i-1):\n            if array[j] > array[j+1]:\n                array[j], array[j+1] = array[j+1], array[j]\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 40, 4, true),

-- Aula 5
('Complexidade O(log n) - Logarítmica',
 'Busca binária e algoritmos logarítmicos',
 E'# O(log n) - Logarítmica\n\n```python\ndef busca_binaria(array, alvo):\n    esq, dir = 0, len(array)-1\n    while esq <= dir:\n        meio = (esq + dir) // 2\n        if array[meio] == alvo:\n            return meio\n        elif array[meio] < alvo:\n            esq = meio + 1\n        else:\n            dir = meio - 1\n    return -1\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 35, 5, true),

-- Aula 6
('Análise de Casos: Melhor, Médio e Pior',
 'Entenda os diferentes cenários de execução',
 E'# Análise de Casos\n\n## Melhor Caso\nMenor número de operações\n\n## Pior Caso\nMaior número de operações (foco do Big O)\n\n## Caso Médio\nMédia estatística',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 30, 6, true);

-- ========================================================
-- AULAS DE ORDENAÇÃO
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 7
('Bubble Sort',
 'O algoritmo de ordenação mais simples',
 E'# Bubble Sort\n\n```python\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr\n```\n\n**Complexidade:** O(n²)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'iniciante', 35, 1, true),

-- Aula 8
('Merge Sort',
 'Ordenação por divisão e conquista',
 E'# Merge Sort\n\n```python\ndef merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\n```\n\n**Complexidade:** O(n log n)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'intermediario', 45, 2, true),

-- Aula 9
('Quick Sort',
 'Algoritmo de ordenação mais rápido na prática',
 E'# Quick Sort\n\n```python\ndef quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + middle + quick_sort(right)\n```\n\n**Complexidade:** O(n log n) médio, O(n²) pior',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'intermediario', 50, 3, true),

-- Aula 10
('Heap Sort',
 'Ordenação usando estrutura de heap',
 E'# Heap Sort\n\nUtiliza estrutura de heap binária.\n\n**Vantagens:**\n- O(n log n) sempre\n- In-place (pouca memória)\n\n**Complexidade:** O(n log n)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'avancado', 50, 4, true);

-- ========================================================
-- AULAS DE BUSCA
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 11
('Busca Linear',
 'Busca sequencial em arrays',
 E'# Busca Linear\n\n```python\ndef busca_linear(arr, alvo):\n    for i, val in enumerate(arr):\n        if val == alvo:\n            return i\n    return -1\n```\n\n**Complexidade:** O(n)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
 'iniciante', 25, 1, true),

-- Aula 12
('Busca Binária',
 'Busca eficiente em arrays ordenados',
 E'# Busca Binária\n\n```python\ndef busca_binaria(arr, alvo):\n    esq, dir = 0, len(arr)-1\n    while esq <= dir:\n        meio = (esq + dir) // 2\n        if arr[meio] == alvo:\n            return meio\n        elif arr[meio] < alvo:\n            esq = meio + 1\n        else:\n            dir = meio - 1\n    return -1\n```\n\n**Complexidade:** O(log n)\n**Requisito:** Array ordenado',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
 'intermediario', 35, 2, true);

-- ========================================================
-- AULAS DE ESTRUTURAS DE DADOS
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 13
('Arrays e Listas',
 'Estruturas de dados fundamentais',
 E'# Arrays e Listas\n\n## Arrays\n- Tamanho fixo\n- Acesso O(1)\n\n## Listas (Python)\n- Tamanho dinâmico\n- Append O(1) amortizado\n\n```python\n# Operações\narr = [1, 2, 3]\narr.append(4)  # O(1)\narr[0]         # O(1)\narr.pop()      # O(1)\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'iniciante', 40, 1, true),

-- Aula 14
('Pilhas e Filas',
 'Estruturas LIFO e FIFO',
 E'# Pilhas (Stack) - LIFO\n\n```python\npilha = []\npilha.append(1)  # push\npilha.pop()      # pop\n```\n\n# Filas (Queue) - FIFO\n\n```python\nfrom collections import deque\nfila = deque()\nfila.append(1)      # enqueue\nfila.popleft()      # dequeue\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'iniciante', 35, 2, true),

-- Aula 15
('Árvores Binárias',
 'Estruturas hierárquicas',
 E'# Árvores Binárias\n\n```python\nclass No:\n    def __init__(self, valor):\n        self.valor = valor\n        self.esquerda = None\n        self.direita = None\n```\n\n## Operações:\n- Busca: O(log n) balanceada\n- Inserção: O(log n)\n- Remoção: O(log n)',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'intermediario', 45, 3, true),

-- Aula 16
('Grafos',
 'Representação e travessia',
 E'# Grafos\n\n## Representações:\n1. Lista de Adjacências\n2. Matriz de Adjacências\n\n```python\n# Lista de Adjacências\ngrafo = {\n    "A": ["B", "C"],\n    "B": ["D"],\n    "C": ["D"],\n    "D": []\n}\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'intermediario', 50, 4, true);

-- ========================================================
-- AULAS DE PROGRAMAÇÃO DINÂMICA
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 17
('Introdução à Programação Dinâmica',
 'Otimização com memoização',
 E'# Programação Dinâmica\n\n## Fibonacci Recursivo vs DP\n\n```python\n# Recursivo (lento): O(2^n)\ndef fib_rec(n):\n    if n <= 1:\n        return n\n    return fib_rec(n-1) + fib_rec(n-2)\n\n# DP (rápido): O(n)\ndef fib_dp(n):\n    if n <= 1:\n        return n\n    dp = [0] * (n+1)\n    dp[1] = 1\n    for i in range(2, n+1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]\n```',
 (SELECT id FROM public.topicos WHERE nome = 'Programação Dinâmica'),
 'avancado', 60, 1, true);

-- ========================================================
-- AULAS DE GRAFOS
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- Aula 18
('DFS - Busca em Profundidade',
 'Travessia de grafos em profundidade',
 E'# DFS (Depth-First Search)\n\n```python\ndef dfs(grafo, inicio, visitados=None):\n    if visitados is None:\n        visitados = set()\n    visitados.add(inicio)\n    print(inicio)\n    \n    for vizinho in grafo[inicio]:\n        if vizinho not in visitados:\n            dfs(grafo, vizinho, visitados)\n    \n    return visitados\n```\n\n**Complexidade:** O(V + E)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'intermediario', 45, 1, true),

-- Aula 19
('BFS - Busca em Largura',
 'Travessia de grafos em largura',
 E'# BFS (Breadth-First Search)\n\n```python\nfrom collections import deque\n\ndef bfs(grafo, inicio):\n    visitados = set([inicio])\n    fila = deque([inicio])\n    \n    while fila:\n        vertice = fila.popleft()\n        print(vertice)\n        \n        for vizinho in grafo[vertice]:\n            if vizinho not in visitados:\n                visitados.add(vizinho)\n                fila.append(vizinho)\n```\n\n**Complexidade:** O(V + E)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'intermediario', 45, 2, true),

-- Aula 20
('Algoritmo de Dijkstra',
 'Menor caminho em grafos ponderados',
 E'# Dijkstra\n\nEncontra o menor caminho de um vértice para todos os outros.\n\n**Complexidade:** O((V + E) log V) com heap\n\n**Aplicações:**\n- GPS/Mapas\n- Redes de computadores\n- Roteamento',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'avancado', 60, 3, true);

-- ========================================================
-- EXERCÍCIOS
-- ========================================================

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem) VALUES

-- Exercício 1
((SELECT id FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation'),
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'Identificar Complexidade O(1)',
 E'Qual a complexidade?\n\n```python\ndef func(arr):\n    return arr[0]\n```',
 'iniciante',
 'Quantas operações independente do tamanho?',
 E'**Resposta:** O(1)\n\nAcesso direto a índice é sempre constante.', 1),

-- Exercício 2
((SELECT id FROM public.aulas WHERE titulo = 'Complexidade O(n) - Linear'),
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'Analisar Loop Simples',
 E'Qual a complexidade?\n\n```python\ndef soma(arr):\n    total = 0\n    for x in arr:\n        total += x\n    return total\n```',
 'iniciante',
 'Quantas vezes o loop executa?',
 E'**Resposta:** O(n)\n\nO loop percorre todos os n elementos uma vez.', 2),

-- Exercício 3
((SELECT id FROM public.aulas WHERE titulo = 'Bubble Sort'),
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'Implementar Bubble Sort',
 'Implemente o algoritmo Bubble Sort em Python.',
 'iniciante',
 'Use loops aninhados para comparar elementos adjacentes.',
 E'```python\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr\n```', 1);

-- ========================================================
-- VERIFICAÇÃO FINAL
-- ========================================================

SELECT
  'Aulas Criadas' as tipo,
  COUNT(*)::text as total
FROM public.aulas
WHERE topico_id IN (SELECT id FROM public.topicos)

UNION ALL

SELECT
  'Exercícios Criados',
  COUNT(*)::text
FROM public.exercicios;

-- Mensagem de sucesso
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '================================================';
  RAISE NOTICE '✓✓✓ CONTEÚDO POPULADO COM SUCESSO! ✓✓✓';
  RAISE NOTICE '================================================';
  RAISE NOTICE '';
  RAISE NOTICE 'Total de aulas: 20';
  RAISE NOTICE 'Total de exercícios: 3';
  RAISE NOTICE '';
  RAISE NOTICE 'Acesse /dashboard para ver as aulas!';
  RAISE NOTICE '================================================';
END $$;
