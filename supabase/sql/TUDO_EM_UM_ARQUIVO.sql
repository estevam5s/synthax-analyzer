-- ========================================================
-- SETUP COMPLETO DO SISTEMA DE ALGORITMOS
-- Este arquivo cria as tabelas E popula com conteúdo
-- Execute APENAS ESTE arquivo no Supabase SQL Editor
-- ========================================================

-- ========================================================
-- PARTE 1: CRIAR ESTRUTURA (se não existir)
-- ========================================================

-- Criar enums (se não existirem)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        CREATE TYPE public.user_role AS ENUM ('aluno', 'admin');
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'difficulty_level') THEN
        CREATE TYPE public.difficulty_level AS ENUM ('iniciante', 'intermediario', 'avancado');
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enrollment_status') THEN
        CREATE TYPE public.enrollment_status AS ENUM ('matriculado', 'em_andamento', 'concluido', 'cancelado');
    END IF;
END $$;

-- Criar tabela profiles (se não existir)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome_completo TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  curso TEXT,
  role public.user_role NOT NULL DEFAULT 'aluno',
  avatar_url TEXT,
  has_paid BOOLEAN DEFAULT FALSE,
  professor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  api_key_used TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Criar tabela topicos (se não existir)
CREATE TABLE IF NOT EXISTS public.topicos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL UNIQUE,
  descricao TEXT NOT NULL,
  ordem INT NOT NULL,
  icone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Criar tabela aulas (se não existir)
CREATE TABLE IF NOT EXISTS public.aulas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  conteudo TEXT NOT NULL,
  topico_id UUID REFERENCES public.topicos(id) ON DELETE CASCADE,
  nivel_dificuldade public.difficulty_level NOT NULL DEFAULT 'iniciante',
  duracao_minutos INT,
  video_url TEXT,
  ordem INT NOT NULL,
  ativa BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Criar tabela exercicios (se não existir)
CREATE TABLE IF NOT EXISTS public.exercicios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aula_id UUID REFERENCES public.aulas(id) ON DELETE CASCADE,
  topico_id UUID REFERENCES public.topicos(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  enunciado TEXT NOT NULL,
  nivel_dificuldade public.difficulty_level NOT NULL DEFAULT 'iniciante',
  dica TEXT,
  solucao TEXT,
  ordem INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Criar tabela matriculas (se não existir)
CREATE TABLE IF NOT EXISTS public.matriculas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  aula_id UUID REFERENCES public.aulas(id) ON DELETE CASCADE,
  status public.enrollment_status NOT NULL DEFAULT 'matriculado',
  progresso INT NOT NULL DEFAULT 0 CHECK (progresso >= 0 AND progresso <= 100),
  data_conclusao TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(aluno_id, aula_id)
);

-- Mensagem de sucesso para criação de tabelas
DO $$
BEGIN
  RAISE NOTICE '✓ Estrutura de tabelas verificada/criada';
END $$;

-- ========================================================
-- PARTE 2: CRIAR TÓPICOS (se não existirem)
-- ========================================================

INSERT INTO public.topicos (nome, descricao, ordem, icone)
VALUES
  ('Big O Notation', 'Análise de complexidade de algoritmos', 1, '📊'),
  ('Algoritmos de Ordenação', 'Bubble Sort, Merge Sort, Quick Sort e mais', 2, '🔄'),
  ('Algoritmos de Busca', 'Busca Linear e Busca Binária', 3, '🔍'),
  ('Estruturas de Dados', 'Arrays, Listas, Pilhas, Filas, Árvores e Grafos', 4, '🗂️'),
  ('Programação Dinâmica', 'Otimização com memoização', 5, '⚡'),
  ('Algoritmos em Grafos', 'DFS, BFS, Dijkstra e mais', 6, '🕸️')
ON CONFLICT (nome) DO NOTHING;

-- Mensagem de sucesso para tópicos
DO $$
BEGIN
  RAISE NOTICE '✓ Tópicos verificados/criados';
END $$;

-- ========================================================
-- PARTE 3: LIMPAR AULAS ANTIGAS (se existirem)
-- ========================================================

DELETE FROM public.exercicios WHERE aula_id IN (
  SELECT id FROM public.aulas WHERE topico_id IN (
    SELECT id FROM public.topicos WHERE nome IN (
      'Big O Notation',
      'Algoritmos de Ordenação',
      'Algoritmos de Busca',
      'Estruturas de Dados',
      'Programação Dinâmica',
      'Algoritmos em Grafos'
    )
  )
);

DELETE FROM public.aulas WHERE topico_id IN (
  SELECT id FROM public.topicos WHERE nome IN (
    'Big O Notation',
    'Algoritmos de Ordenação',
    'Algoritmos de Busca',
    'Estruturas de Dados',
    'Programação Dinâmica',
    'Algoritmos em Grafos'
  )
);

-- Mensagem de sucesso para limpeza
DO $$
BEGIN
  RAISE NOTICE '✓ Dados antigos removidos (se existiam)';
END $$;

-- ========================================================
-- PARTE 4: POPULAR COM 20 AULAS
-- ========================================================

INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa) VALUES

-- BIG O NOTATION (6 aulas)
('Introdução ao Big O Notation',
 'Fundamentos da análise de complexidade de algoritmos',
 E'# Introdução ao Big O\n\nBig O Notation é usada para descrever a eficiência de algoritmos.\n\n## Exemplos:\n- O(1): Constante\n- O(n): Linear\n- O(n²): Quadrática\n- O(log n): Logarítmica\n\n```python\ndef exemplo_on(array):\n    for item in array:  # O(n)\n        print(item)\n```\n\n## Por que é importante?\n\n1. Comparar algoritmos objetivamente\n2. Prever comportamento com grandes entradas\n3. Identificar gargalos de performance',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 30, 1, true),

('Complexidade O(1) - Constante',
 'Operações em tempo constante',
 E'# O(1) - Tempo Constante\n\nOperações que levam o mesmo tempo independente do tamanho da entrada.\n\n## Exemplos:\n```python\n# Acesso direto\narray[0]  # O(1)\n\n# Hash table\ndicionario[chave]  # O(1)\n\n# Operações aritméticas\na + b  # O(1)\n```\n\n## Estruturas com O(1):\n- Acesso por índice em arrays\n- Push/Pop em pilhas\n- Busca em hash tables (médio)',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 25, 2, true),

('Complexidade O(n) - Linear',
 'Algoritmos lineares',
 E'# O(n) - Linear\n\nTempo cresce proporcionalmente ao tamanho da entrada.\n\n```python\ndef busca_linear(array, alvo):\n    for x in array:  # O(n)\n        if x == alvo:\n            return True\n    return False\n\ndef soma(array):\n    total = 0\n    for num in array:  # O(n)\n        total += num\n    return total\n```\n\n## Crescimento:\n- n = 100 → 100 operações\n- n = 1000 → 1000 operações\n- Escalável e previsível',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'iniciante', 30, 3, true),

('Complexidade O(n²) - Quadrática',
 'Loops aninhados e crescimento quadrático',
 E'# O(n²) - Quadrática\n\nDobrar o tamanho quadruplica o tempo!\n\n```python\ndef bubble_sort(array):\n    for i in range(len(array)):\n        for j in range(len(array)-i-1):\n            if array[j] > array[j+1]:\n                array[j], array[j+1] = array[j+1], array[j]\n\n# Comparar todos os pares\ndef comparar_pares(array):\n    for i in range(len(array)):\n        for j in range(len(array)):\n            if i != j:\n                print(f"{array[i]} e {array[j]}")\n```\n\n## Crescimento:\n- n = 100 → 10,000 operações\n- n = 1000 → 1,000,000 operações\n- Impraticável para n > 10,000',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 40, 4, true),

('Complexidade O(log n) - Logarítmica',
 'Busca binária e algoritmos logarítmicos',
 E'# O(log n) - Logarítmica\n\nDivide o problema pela metade a cada passo.\n\n```python\ndef busca_binaria(array, alvo):\n    esq, dir = 0, len(array)-1\n    while esq <= dir:\n        meio = (esq + dir) // 2\n        if array[meio] == alvo:\n            return meio\n        elif array[meio] < alvo:\n            esq = meio + 1\n        else:\n            dir = meio - 1\n    return -1\n```\n\n## Crescimento:\n- n = 1,000 → ~10 operações\n- n = 1,000,000 → ~20 operações\n- Extremamente eficiente!',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 35, 5, true),

('Análise de Casos: Melhor, Médio e Pior',
 'Entenda os diferentes cenários de execução',
 E'# Análise de Casos\n\n## Melhor Caso\nMenor número de operações possível.\n\n## Pior Caso\nMaior número de operações (foco do Big O).\n\n## Caso Médio\nMédia estatística de todas as entradas.\n\n## Exemplo: Quick Sort\n```python\ndef quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + middle + quick_sort(right)\n```\n\n- Melhor/Médio: O(n log n)\n- Pior: O(n²)',
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'intermediario', 30, 6, true),

-- ALGORITMOS DE ORDENAÇÃO (4 aulas)
('Bubble Sort',
 'O algoritmo de ordenação mais simples',
 E'# Bubble Sort\n\nCompara elementos adjacentes e os troca se estiverem fora de ordem.\n\n```python\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        trocou = False\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                trocou = True\n        if not trocou:\n            break\n    return arr\n```\n\n**Complexidade:**\n- Melhor: O(n) - já ordenado\n- Pior: O(n²) - ordem reversa\n- Espaço: O(1)\n\n**Vantagens:** Simples, estável\n**Desvantagens:** Muito lento para arrays grandes',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'iniciante', 35, 1, true),

('Merge Sort',
 'Ordenação por divisão e conquista',
 E'# Merge Sort\n\nDivide o array ao meio recursivamente, ordena e combina.\n\n```python\ndef merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    \n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    \n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    \n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    \n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n```\n\n**Complexidade:**\n- Sempre: O(n log n)\n- Espaço: O(n)\n\n**Vantagens:** Estável, previsível\n**Desvantagens:** Usa memória extra',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'intermediario', 45, 2, true),

('Quick Sort',
 'Algoritmo de ordenação mais rápido na prática',
 E'# Quick Sort\n\nEscolhe um pivot e particiona o array.\n\n```python\ndef quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    \n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    \n    return quick_sort(left) + middle + quick_sort(right)\n```\n\n**Complexidade:**\n- Melhor/Médio: O(n log n)\n- Pior: O(n²)\n- Espaço: O(log n)\n\n**Vantagens:** Muito rápido na prática, in-place\n**Desvantagens:** Não estável, pior caso O(n²)',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'intermediario', 50, 3, true),

('Heap Sort',
 'Ordenação usando estrutura de heap',
 E'# Heap Sort\n\nUtiliza heap binária para ordenar.\n\n## Características:\n- Sempre O(n log n)\n- In-place (pouca memória)\n- Não estável\n\n## Aplicações:\n- Quando precisa de O(n log n) garantido\n- Memória limitada\n- Priority queues\n\n**Complexidade:** O(n log n) sempre',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'avancado', 50, 4, true),

-- ALGORITMOS DE BUSCA (2 aulas)
('Busca Linear',
 'Busca sequencial em arrays',
 E'# Busca Linear\n\nPercorre o array sequencialmente.\n\n```python\ndef busca_linear(arr, alvo):\n    for i, val in enumerate(arr):\n        if val == alvo:\n            return i\n    return -1\n\n# Buscar todas as ocorrências\ndef buscar_todos(arr, alvo):\n    indices = []\n    for i, val in enumerate(arr):\n        if val == alvo:\n            indices.append(i)\n    return indices\n```\n\n**Complexidade:** O(n)\n**Quando usar:** Arrays pequenos, não ordenados',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
 'iniciante', 25, 1, true),

('Busca Binária',
 'Busca eficiente em arrays ordenados',
 E'# Busca Binária\n\nDivide o espaço de busca pela metade.\n\n```python\ndef busca_binaria(arr, alvo):\n    esq, dir = 0, len(arr)-1\n    \n    while esq <= dir:\n        meio = (esq + dir) // 2\n        \n        if arr[meio] == alvo:\n            return meio\n        elif arr[meio] < alvo:\n            esq = meio + 1\n        else:\n            dir = meio - 1\n    \n    return -1\n\n# Recursiva\ndef busca_binaria_rec(arr, alvo, esq=0, dir=None):\n    if dir is None:\n        dir = len(arr) - 1\n    \n    if esq > dir:\n        return -1\n    \n    meio = (esq + dir) // 2\n    \n    if arr[meio] == alvo:\n        return meio\n    elif arr[meio] < alvo:\n        return busca_binaria_rec(arr, alvo, meio+1, dir)\n    else:\n        return busca_binaria_rec(arr, alvo, esq, meio-1)\n```\n\n**Complexidade:** O(log n)\n**Requisito:** Array DEVE estar ordenado',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
 'intermediario', 35, 2, true),

-- ESTRUTURAS DE DADOS (4 aulas)
('Arrays e Listas',
 'Estruturas de dados fundamentais',
 E'# Arrays e Listas\n\n## Arrays\n- Tamanho fixo\n- Acesso O(1) por índice\n- Memória contígua\n\n## Listas Python\n- Tamanho dinâmico\n- Append O(1) amortizado\n- Pop O(1) do final\n\n```python\n# Operações comuns\narr = [1, 2, 3]\narr.append(4)      # O(1)\narr[0]             # O(1)\narr.pop()          # O(1)\narr.insert(0, 0)   # O(n)\narr.remove(2)      # O(n)\n5 in arr           # O(n)\n```\n\n## Quando usar:\n- Acesso aleatório frequente\n- Tamanho previsível\n- Iterações sequenciais',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'iniciante', 40, 1, true),

('Pilhas e Filas',
 'Estruturas LIFO e FIFO',
 E'# Pilhas (Stack) - LIFO\n\nLast In, First Out\n\n```python\npilha = []\npilha.append(1)  # push - O(1)\npilha.append(2)\npilha.pop()      # pop - O(1) - retorna 2\n```\n\n## Aplicações:\n- Histórico do navegador\n- Ctrl+Z (undo)\n- Chamadas de função (call stack)\n\n# Filas (Queue) - FIFO\n\nFirst In, First Out\n\n```python\nfrom collections import deque\nfila = deque()\nfila.append(1)      # enqueue - O(1)\nfila.append(2)\nfila.popleft()      # dequeue - O(1) - retorna 1\n```\n\n## Aplicações:\n- Fila de impressão\n- Processamento de tarefas\n- BFS em grafos',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'iniciante', 35, 2, true),

('Árvores Binárias',
 'Estruturas hierárquicas',
 E'# Árvores Binárias\n\nCada nó tem no máximo 2 filhos.\n\n```python\nclass No:\n    def __init__(self, valor):\n        self.valor = valor\n        self.esquerda = None\n        self.direita = None\n\nclass ArvoreBinaria:\n    def __init__(self):\n        self.raiz = None\n    \n    def inserir(self, valor):\n        if not self.raiz:\n            self.raiz = No(valor)\n        else:\n            self._inserir_rec(self.raiz, valor)\n    \n    def _inserir_rec(self, no, valor):\n        if valor < no.valor:\n            if no.esquerda is None:\n                no.esquerda = No(valor)\n            else:\n                self._inserir_rec(no.esquerda, valor)\n        else:\n            if no.direita is None:\n                no.direita = No(valor)\n            else:\n                self._inserir_rec(no.direita, valor)\n```\n\n## Operações (balanceada):\n- Busca: O(log n)\n- Inserção: O(log n)\n- Remoção: O(log n)',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'intermediario', 45, 3, true),

('Grafos',
 'Representação e conceitos básicos',
 E'# Grafos\n\nConjunto de vértices e arestas.\n\n## Representação: Lista de Adjacências\n\n```python\ngrafo = {\n    "A": ["B", "C"],\n    "B": ["A", "D"],\n    "C": ["A", "D"],\n    "D": ["B", "C"]\n}\n```\n\n## Representação: Matriz de Adjacências\n\n```python\n# Grafo com 4 vértices\nmatriz = [\n    [0, 1, 1, 0],  # A conecta com B, C\n    [1, 0, 0, 1],  # B conecta com A, D\n    [1, 0, 0, 1],  # C conecta com A, D\n    [0, 1, 1, 0]   # D conecta com B, C\n]\n```\n\n## Tipos:\n- Direcionado vs Não-direcionado\n- Ponderado vs Não-ponderado\n- Cíclico vs Acíclico',
 (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
 'intermediario', 50, 4, true),

-- PROGRAMAÇÃO DINÂMICA (1 aula)
('Introdução à Programação Dinâmica',
 'Otimização com memoização',
 E'# Programação Dinâmica\n\nOtimiza problemas com subproblemas sobrepostos.\n\n## Fibonacci: Recursivo vs DP\n\n```python\n# Recursivo (LENTO): O(2^n)\ndef fib_rec(n):\n    if n <= 1:\n        return n\n    return fib_rec(n-1) + fib_rec(n-2)\n\n# DP com Memoização: O(n)\ndef fib_memo(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)\n    return memo[n]\n\n# DP Tabulação: O(n)\ndef fib_dp(n):\n    if n <= 1:\n        return n\n    dp = [0] * (n+1)\n    dp[1] = 1\n    for i in range(2, n+1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]\n\n# Otimizado em espaço: O(1)\ndef fib_otimo(n):\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n+1):\n        a, b = b, a + b\n    return b\n```\n\n## Quando usar:\n- Subestrutura ótima\n- Subproblemas sobrepostos',
 (SELECT id FROM public.topicos WHERE nome = 'Programação Dinâmica'),
 'avancado', 60, 1, true),

-- ALGORITMOS EM GRAFOS (3 aulas)
('DFS - Busca em Profundidade',
 'Travessia de grafos em profundidade',
 E'# DFS (Depth-First Search)\n\nExplora o máximo possível antes de retroceder.\n\n```python\ndef dfs(grafo, inicio, visitados=None):\n    if visitados is None:\n        visitados = set()\n    \n    visitados.add(inicio)\n    print(inicio)\n    \n    for vizinho in grafo[inicio]:\n        if vizinho not in visitados:\n            dfs(grafo, vizinho, visitados)\n    \n    return visitados\n\n# Iterativa (com pilha)\ndef dfs_iterativo(grafo, inicio):\n    visitados = set()\n    pilha = [inicio]\n    \n    while pilha:\n        vertice = pilha.pop()\n        if vertice not in visitados:\n            visitados.add(vertice)\n            print(vertice)\n            for vizinho in grafo[vertice]:\n                if vizinho not in visitados:\n                    pilha.append(vizinho)\n    \n    return visitados\n```\n\n**Complexidade:** O(V + E)\n**Aplicações:** Detectar ciclos, componentes conexos',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'intermediario', 45, 1, true),

('BFS - Busca em Largura',
 'Travessia de grafos em largura',
 E'# BFS (Breadth-First Search)\n\nExplora todos os vizinhos antes de ir mais fundo.\n\n```python\nfrom collections import deque\n\ndef bfs(grafo, inicio):\n    visitados = set([inicio])\n    fila = deque([inicio])\n    \n    while fila:\n        vertice = fila.popleft()\n        print(vertice)\n        \n        for vizinho in grafo[vertice]:\n            if vizinho not in visitados:\n                visitados.add(vizinho)\n                fila.append(vizinho)\n    \n    return visitados\n\n# BFS com distâncias\ndef bfs_distancias(grafo, inicio):\n    distancias = {inicio: 0}\n    fila = deque([inicio])\n    \n    while fila:\n        vertice = fila.popleft()\n        dist_atual = distancias[vertice]\n        \n        for vizinho in grafo[vertice]:\n            if vizinho not in distancias:\n                distancias[vizinho] = dist_atual + 1\n                fila.append(vizinho)\n    \n    return distancias\n```\n\n**Complexidade:** O(V + E)\n**Aplicações:** Menor caminho (não ponderado), árvore geradora',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'intermediario', 45, 2, true),

('Algoritmo de Dijkstra',
 'Menor caminho em grafos ponderados',
 E'# Dijkstra\n\nEncontra o menor caminho em grafos ponderados (pesos positivos).\n\n## Pseudocódigo:\n1. Inicializar distâncias (infinito para todos, 0 para início)\n2. Usar heap para processar vértice com menor distância\n3. Atualizar distâncias dos vizinhos\n4. Repetir até processar todos\n\n## Implementação:\n```python\nimport heapq\n\ndef dijkstra(grafo, inicio):\n    distancias = {v: float("inf") for v in grafo}\n    distancias[inicio] = 0\n    pq = [(0, inicio)]\n    \n    while pq:\n        dist_atual, vertice_atual = heapq.heappop(pq)\n        \n        if dist_atual > distancias[vertice_atual]:\n            continue\n        \n        for vizinho, peso in grafo[vertice_atual]:\n            distancia = dist_atual + peso\n            \n            if distancia < distancias[vizinho]:\n                distancias[vizinho] = distancia\n                heapq.heappush(pq, (distancia, vizinho))\n    \n    return distancias\n```\n\n**Complexidade:** O((V + E) log V) com heap\n**Aplicações:** GPS, redes de computadores, roteamento',
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'avancado', 60, 3, true);

-- Mensagem de sucesso para aulas
DO $$
BEGIN
  RAISE NOTICE '✓ 20 aulas criadas com sucesso!';
END $$;

-- ========================================================
-- PARTE 5: ADICIONAR 5 EXERCÍCIOS
-- ========================================================

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem) VALUES

((SELECT id FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation'),
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'Identificar Complexidade O(1)',
 E'Qual a complexidade?\n\n```python\ndef func(arr):\n    return arr[0]\n```',
 'iniciante',
 'Quantas operações independente do tamanho?',
 E'**Resposta:** O(1)\n\nAcesso direto a índice é sempre constante, independente do tamanho do array.', 1),

((SELECT id FROM public.aulas WHERE titulo = 'Complexidade O(n) - Linear'),
 (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
 'Analisar Loop Simples',
 E'Qual a complexidade?\n\n```python\ndef soma(arr):\n    total = 0\n    for x in arr:\n        total += x\n    return total\n```',
 'iniciante',
 'Quantas vezes o loop executa?',
 E'**Resposta:** O(n)\n\nO loop percorre todos os n elementos exatamente uma vez. Cada operação dentro do loop é O(1), então o total é O(n).', 2),

((SELECT id FROM public.aulas WHERE titulo = 'Bubble Sort'),
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
 'Implementar Bubble Sort',
 'Implemente o algoritmo Bubble Sort em Python que ordene um array de números.',
 'iniciante',
 'Use dois loops aninhados. Compare elementos adjacentes e troque se necessário.',
 E'```python\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        trocou = False\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                trocou = True\n        if not trocou:\n            break\n    return arr\n\n# Teste\nprint(bubble_sort([64, 34, 25, 12, 22, 11, 90]))\n# [11, 12, 22, 25, 34, 64, 90]\n```', 1),

((SELECT id FROM public.aulas WHERE titulo = 'Busca Binária'),
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
 'Implementar Busca Binária',
 'Implemente busca binária para encontrar um elemento em um array ordenado.',
 'intermediario',
 'Divida o array pela metade a cada iteração. Compare o elemento do meio com o alvo.',
 E'```python\ndef busca_binaria(arr, alvo):\n    esq, dir = 0, len(arr) - 1\n    \n    while esq <= dir:\n        meio = (esq + dir) // 2\n        \n        if arr[meio] == alvo:\n            return meio\n        elif arr[meio] < alvo:\n            esq = meio + 1\n        else:\n            dir = meio - 1\n    \n    return -1\n\n# Teste\narr = [1, 3, 5, 7, 9, 11, 13]\nprint(busca_binaria(arr, 7))  # 3\nprint(busca_binaria(arr, 6))  # -1\n```', 1),

((SELECT id FROM public.aulas WHERE titulo = 'DFS - Busca em Profundidade'),
 (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
 'Implementar DFS',
 'Implemente DFS para percorrer um grafo representado como dicionário.',
 'intermediario',
 'Use recursão ou uma pilha. Marque vértices como visitados.',
 E'```python\ndef dfs(grafo, inicio, visitados=None):\n    if visitados is None:\n        visitados = set()\n    \n    visitados.add(inicio)\n    print(inicio, end=" ")\n    \n    for vizinho in grafo.get(inicio, []):\n        if vizinho not in visitados:\n            dfs(grafo, vizinho, visitados)\n    \n    return visitados\n\n# Teste\ngrafo = {\n    "A": ["B", "C"],\n    "B": ["D"],\n    "C": ["D"],\n    "D": []\n}\n\ndfs(grafo, "A")  # A B D C\n```', 1);

-- Mensagem de sucesso para exercícios
DO $$
BEGIN
  RAISE NOTICE '✓ 5 exercícios criados com sucesso!';
END $$;

-- ========================================================
-- PARTE 6: VERIFICAÇÃO E MENSAGEM FINAL
-- ========================================================

DO $$
DECLARE
  aulas_count INTEGER;
  exercicios_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO aulas_count FROM public.aulas;
  SELECT COUNT(*) INTO exercicios_count FROM public.exercicios;

  RAISE NOTICE '';
  RAISE NOTICE '================================================';
  RAISE NOTICE '✓✓✓ SISTEMA COMPLETO! TUDO FUNCIONANDO! ✓✓✓';
  RAISE NOTICE '================================================';
  RAISE NOTICE '';
  RAISE NOTICE 'Total de aulas no banco: %', aulas_count;
  RAISE NOTICE 'Total de exercícios no banco: %', exercicios_count;
  RAISE NOTICE '';
  RAISE NOTICE 'Conteúdo adicionado nesta execução:';
  RAISE NOTICE '  • Big O Notation (6 aulas)';
  RAISE NOTICE '  • Algoritmos de Ordenação (4 aulas)';
  RAISE NOTICE '  • Algoritmos de Busca (2 aulas)';
  RAISE NOTICE '  • Estruturas de Dados (4 aulas)';
  RAISE NOTICE '  • Programação Dinâmica (1 aula)';
  RAISE NOTICE '  • Algoritmos em Grafos (3 aulas)';
  RAISE NOTICE '  • Exercícios práticos (5 exercícios)';
  RAISE NOTICE '';
  RAISE NOTICE 'Acesse /dashboard > aba Aulas para visualizar!';
  RAISE NOTICE '================================================';
END $$;

-- Ver resumo por tópico
SELECT
  'Resumo por Tópico' as info,
  t.nome as topico,
  COUNT(a.id)::text as total_aulas
FROM public.topicos t
LEFT JOIN public.aulas a ON a.topico_id = t.id
GROUP BY t.nome, t.ordem
ORDER BY t.ordem;
