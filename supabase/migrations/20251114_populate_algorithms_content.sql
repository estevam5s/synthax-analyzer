-- ==============================================
-- MIGRATION: Popular Conteúdo de Algoritmos
-- Criado em: 2025-11-14
-- Descrição: Popula o banco com aulas e exercícios de algoritmos
-- ==============================================

-- ==============================================
-- AULAS: BIG O NOTATION
-- ==============================================

-- Aula 1: Introdução ao Big O
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Introdução ao Big O Notation',
  'Entenda o que é Big O Notation e por que ela é fundamental para análise de algoritmos.',
  E'# Introdução ao Big O Notation\n\n## O que é Big O?\n\nBig O Notation é uma notação matemática que descreve o comportamento limite de uma função quando o argumento tende a um valor particular ou ao infinito. Na computação, usamos para descrever a complexidade de tempo ou espaço de um algoritmo.\n\n## Por que é importante?\n\n- Comparar eficiência de algoritmos\n- Prever comportamento com grandes entradas\n- Tomar decisões de design informadas\n- Otimizar código crítico\n\n## Exemplo Básico\n\n```python\ndef busca_linear(array, alvo):\n    for i in range(len(array)):\n        if array[i] == alvo:\n            return i\n    return -1\n```\n\nEste algoritmo tem complexidade O(n), pois no pior caso precisa verificar todos os n elementos.\n\n## Foco no Pior Caso\n\nGeralmente analisamos o pior caso porque:\n- Garante limite superior de performance\n- Evita surpresas em produção\n- Mais útil para decisões de engenharia',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'iniciante',
  30,
  1;

-- Aula 2: Complexidades Comuns
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Complexidades Comuns: O(1), O(n), O(n²)',
  'Aprenda as complexidades mais comuns e como identificá-las no código.',
  E'# Complexidades Comuns\n\n## O(1) - Constante\n\nOperações que levam o mesmo tempo independente do tamanho da entrada.\n\n```python\ndef primeiro_elemento(array):\n    return array[0]  # Sempre 1 operação\n\ndef acessar_dict(dicionario, chave):\n    return dicionario[chave]  # Hash table: O(1)\n```\n\n## O(n) - Linear\n\nTempo de execução cresce proporcionalmente ao tamanho da entrada.\n\n```python\ndef soma_array(array):\n    total = 0\n    for num in array:  # Percorre n elementos\n        total += num\n    return total\n```\n\n## O(n²) - Quadrática\n\nComum em loops aninhados. Dobrar o tamanho da entrada quadruplica o tempo.\n\n```python\ndef pares_duplicados(array):\n    pares = []\n    for i in range(len(array)):      # n iterações\n        for j in range(len(array)):  # n iterações para cada i\n            if i != j and array[i] == array[j]:\n                pares.append((i, j))\n    return pares\n```\n\n## Comparação de Crescimento\n\n| n | O(1) | O(log n) | O(n) | O(n log n) | O(n²) | O(2ⁿ) |\n|---|------|----------|------|------------|-------|-------|\n| 10 | 1 | 3 | 10 | 33 | 100 | 1,024 |\n| 100 | 1 | 7 | 100 | 664 | 10,000 | 1.27×10³⁰ |\n| 1,000 | 1 | 10 | 1,000 | 9,966 | 1,000,000 | ... |',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'iniciante',
  45,
  2;

-- Aula 3: Complexidades Logarítmicas
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Complexidade Logarítmica: O(log n)',
  'Entenda algoritmos logarítmicos e busca binária.',
  E'# Complexidade Logarítmica\n\n## O(log n) - Logarítmica\n\nAparece em algoritmos que dividem o problema pela metade a cada passo.\n\n## Busca Binária - Exemplo Clássico\n\n```python\ndef busca_binaria(array_ordenado, alvo):\n    esquerda, direita = 0, len(array_ordenado) - 1\n    \n    while esquerda <= direita:\n        meio = (esquerda + direita) // 2\n        \n        if array_ordenado[meio] == alvo:\n            return meio\n        elif array_ordenado[meio] < alvo:\n            esquerda = meio + 1  # Descarta metade esquerda\n        else:\n            direita = meio - 1   # Descarta metade direita\n    \n    return -1\n```\n\n## Por que é O(log n)?\n\n- A cada iteração, reduzimos o espaço de busca pela metade\n- Para um array de 1024 elementos, precisamos no máximo 10 comparações (log₂(1024) = 10)\n- Muito mais eficiente que O(n) para grandes conjuntos\n\n## Outros Exemplos\n\n```python\n# Árvore binária de busca balanceada\ndef buscar_arvore(raiz, valor):\n    if raiz is None or raiz.valor == valor:\n        return raiz\n    \n    if valor < raiz.valor:\n        return buscar_arvore(raiz.esquerda, valor)\n    else:\n        return buscar_arvore(raiz.direita, valor)\n```',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'intermediario',
  40,
  3;

-- Aula 4: Análise de Casos
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Melhor, Pior e Caso Médio',
  'Análise completa dos diferentes cenários de execução.',
  E'# Análise de Casos\n\n## Três Perspectivas\n\n### 1. Melhor Caso (Best Case)\nMenor quantidade de operações possíveis.\n\n### 2. Pior Caso (Worst Case)\nMaior quantidade de operações possíveis.\n\n### 3. Caso Médio (Average Case)\nMédia das operações considerando todas as entradas possíveis.\n\n## Exemplo: Quick Sort\n\n```python\ndef quick_sort(array):\n    if len(array) <= 1:\n        return array\n    \n    pivot = array[len(array) // 2]\n    menores = [x for x in array if x < pivot]\n    iguais = [x for x in array if x == pivot]\n    maiores = [x for x in array if x > pivot]\n    \n    return quick_sort(menores) + iguais + quick_sort(maiores)\n```\n\n**Melhor/Médio Caso:** O(n log n) - pivot divide array balanceadamente\n**Pior Caso:** O(n²) - pivot é sempre o menor/maior elemento\n\n## Exemplo: Busca Linear\n\n```python\ndef busca_linear(array, alvo):\n    for i, valor in enumerate(array):\n        if valor == alvo:\n            return i\n    return -1\n```\n\n**Melhor Caso:** O(1) - elemento está na primeira posição\n**Pior Caso:** O(n) - elemento está na última posição ou não existe\n**Caso Médio:** O(n/2) = O(n) - elemento está no meio estatisticamente\n\n## Qual Usar?\n\nNa prática, focamos no **pior caso** porque:\n- Garante que o algoritmo não será mais lento\n- Mais conservador e seguro\n- Melhor para planejamento de capacidade',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'intermediario',
  35,
  4;

-- ==============================================
-- AULAS: ALGORITMOS DE ORDENAÇÃO
-- ==============================================

-- Aula 5: Bubble Sort
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Bubble Sort: O Algoritmo Mais Simples',
  'Aprenda o algoritmo de ordenação mais básico e sua análise de complexidade.',
  E'# Bubble Sort\n\n## Como Funciona\n\nO Bubble Sort compara elementos adjacentes e os troca se estiverem fora de ordem. Os maiores valores "flutuam" para o final do array como bolhas.\n\n## Implementação\n\n```python\ndef bubble_sort(array):\n    n = len(array)\n    \n    for i in range(n):\n        # Flag para otimização\n        trocou = False\n        \n        # Últimos i elementos já estão ordenados\n        for j in range(0, n - i - 1):\n            if array[j] > array[j + 1]:\n                # Troca elementos adjacentes\n                array[j], array[j + 1] = array[j + 1], array[j]\n                trocou = True\n        \n        # Se não houve trocas, array já está ordenado\n        if not trocou:\n            break\n    \n    return array\n```\n\n## Análise de Complexidade\n\n**Tempo:**\n- Melhor Caso: O(n) - array já ordenado, apenas 1 passada\n- Pior Caso: O(n²) - array em ordem reversa\n- Caso Médio: O(n²)\n\n**Espaço:** O(1) - ordena in-place\n\n## Vantagens\n- Simples de implementar\n- Estável (mantém ordem relativa de elementos iguais)\n- Detecta arrays já ordenados\n\n## Desvantagens\n- Muito lento para arrays grandes\n- O(n²) é proibitivo em produção\n- Superado por algoritmos modernos',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
  'iniciante',
  40,
  1;

-- Aula 6: Merge Sort
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Merge Sort: Dividir e Conquistar',
  'Algoritmo eficiente baseado em divisão e conquista.',
  E'# Merge Sort\n\n## Estratégia: Dividir e Conquistar\n\n1. **Dividir:** Dividir array ao meio recursivamente\n2. **Conquistar:** Ordenar cada metade\n3. **Combinar:** Mesclar as metades ordenadas\n\n## Implementação\n\n```python\ndef merge_sort(array):\n    if len(array) <= 1:\n        return array\n    \n    # Dividir\n    meio = len(array) // 2\n    esquerda = merge_sort(array[:meio])\n    direita = merge_sort(array[meio:])\n    \n    # Conquistar (combinar)\n    return merge(esquerda, direita)\n\ndef merge(esquerda, direita):\n    resultado = []\n    i = j = 0\n    \n    # Mesclar arrays ordenados\n    while i < len(esquerda) and j < len(direita):\n        if esquerda[i] <= direita[j]:\n            resultado.append(esquerda[i])\n            i += 1\n        else:\n            resultado.append(direita[j])\n            j += 1\n    \n    # Adicionar elementos restantes\n    resultado.extend(esquerda[i:])\n    resultado.extend(direita[j:])\n    \n    return resultado\n```\n\n## Análise de Complexidade\n\n**Tempo:**\n- Todos os casos: O(n log n)\n- Sempre divide pela metade: log n níveis\n- Cada nível processa n elementos\n\n**Espaço:** O(n) - precisa de arrays auxiliares\n\n## Características\n\n✅ Estável\n✅ Previsível - sempre O(n log n)\n✅ Paralelizável\n❌ Usa memória extra\n❌ Overhead de chamadas recursivas',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
  'intermediario',
  50,
  2;

-- Aula 7: Quick Sort
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Quick Sort: O Mais Rápido na Prática',
  'Entenda o algoritmo de ordenação mais usado em bibliotecas padrão.',
  E'# Quick Sort\n\n## Conceito\n\nEscolhe um elemento como "pivot" e particiona o array de forma que:\n- Elementos menores que o pivot ficam à esquerda\n- Elementos maiores ficam à direita\n- Recursivamente ordena as partições\n\n## Implementação\n\n```python\ndef quick_sort(array, inicio=0, fim=None):\n    if fim is None:\n        fim = len(array) - 1\n    \n    if inicio < fim:\n        # Particionar e obter posição do pivot\n        pivot_pos = particionar(array, inicio, fim)\n        \n        # Ordenar recursivamente as duas partições\n        quick_sort(array, inicio, pivot_pos - 1)\n        quick_sort(array, pivot_pos + 1, fim)\n    \n    return array\n\ndef particionar(array, inicio, fim):\n    # Escolher último elemento como pivot\n    pivot = array[fim]\n    i = inicio - 1\n    \n    for j in range(inicio, fim):\n        if array[j] <= pivot:\n            i += 1\n            array[i], array[j] = array[j], array[i]\n    \n    # Colocar pivot na posição correta\n    array[i + 1], array[fim] = array[fim], array[i + 1]\n    return i + 1\n```\n\n## Escolha do Pivot\n\n```python\n# Pivot Aleatório (melhor na prática)\nimport random\n\ndef particionar_aleatorio(array, inicio, fim):\n    # Escolher pivot aleatório\n    pivot_idx = random.randint(inicio, fim)\n    array[pivot_idx], array[fim] = array[fim], array[pivot_idx]\n    return particionar(array, inicio, fim)\n\n# Mediana de Três\ndef pivot_mediana_tres(array, inicio, fim):\n    meio = (inicio + fim) // 2\n    # Retorna mediana entre inicio, meio e fim\n    if array[inicio] <= array[meio] <= array[fim]:\n        return meio\n    elif array[meio] <= array[inicio] <= array[fim]:\n        return inicio\n    else:\n        return fim\n```\n\n## Análise de Complexidade\n\n**Tempo:**\n- Melhor/Médio: O(n log n) - partições balanceadas\n- Pior: O(n²) - pivot sempre é min/max (array ordenado)\n\n**Espaço:** \n- O(log n) - stack de recursão no melhor caso\n- O(n) - stack no pior caso\n\n## Por que é Tão Usado?\n\n✅ Muito rápido na prática\n✅ Ordena in-place (pouca memória)\n✅ Cache-friendly\n✅ Fácil de otimizar\n❌ Não é estável\n❌ Pior caso O(n²)',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
  'intermediario',
  55,
  3;

-- ==============================================
-- AULAS: ALGORITMOS DE BUSCA
-- ==============================================

-- Aula 8: Busca Linear
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Busca Linear: Simples e Fundamental',
  'O algoritmo de busca mais básico e quando usá-lo.',
  E'# Busca Linear\n\n## Conceito\n\nPercorre o array sequencialmente até encontrar o elemento ou chegar ao final.\n\n## Implementação Básica\n\n```python\ndef busca_linear(array, alvo):\n    """Retorna índice do alvo ou -1 se não encontrado"""\n    for i in range(len(array)):\n        if array[i] == alvo:\n            return i\n    return -1\n\n# Versão Pythônica\ndef busca_linear_v2(array, alvo):\n    try:\n        return array.index(alvo)\n    except ValueError:\n        return -1\n```\n\n## Variações\n\n```python\n# Buscar todas as ocorrências\ndef buscar_todos(array, alvo):\n    indices = []\n    for i, valor in enumerate(array):\n        if valor == alvo:\n            indices.append(i)\n    return indices\n\n# Com predicado customizado\ndef buscar_se(array, predicado):\n    """Busca primeiro elemento que satisfaz predicado"""\n    for i, valor in enumerate(array):\n        if predicado(valor):\n            return i\n    return -1\n\n# Exemplo de uso:\nprimos = [2, 3, 5, 7, 11, 13, 17, 19]\nmaior_que_10 = buscar_se(primos, lambda x: x > 10)  # Retorna 4 (índice do 11)\n```\n\n## Análise\n\n**Tempo:**\n- Melhor: O(1) - elemento na primeira posição\n- Pior: O(n) - elemento na última posição ou inexistente\n- Médio: O(n)\n\n**Espaço:** O(1)\n\n## Quando Usar\n\n✅ Array pequeno (< 100 elementos)\n✅ Array não ordenado\n✅ Busca única (não múltiplas buscas)\n✅ Dados em lista ligada\n❌ Array grande e ordenado (use busca binária)\n❌ Muitas buscas no mesmo array',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
  'iniciante',
  30,
  1;

-- Aula 9: Busca Binária
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Busca Binária: Logarítmica e Eficiente',
  'Algoritmo fundamental para busca em arrays ordenados.',
  E'# Busca Binária\n\n## Pré-requisito\n\n⚠️ **Array DEVE estar ordenado!**\n\n## Conceito\n\n1. Comparar elemento do meio com o alvo\n2. Se igual, encontrou!\n3. Se alvo é menor, buscar na metade esquerda\n4. Se alvo é maior, buscar na metade direita\n5. Repetir até encontrar ou esgotar opções\n\n## Implementação Iterativa\n\n```python\ndef busca_binaria(array, alvo):\n    esquerda, direita = 0, len(array) - 1\n    \n    while esquerda <= direita:\n        meio = (esquerda + direita) // 2\n        \n        if array[meio] == alvo:\n            return meio  # Encontrou!\n        elif array[meio] < alvo:\n            esquerda = meio + 1  # Buscar à direita\n        else:\n            direita = meio - 1   # Buscar à esquerda\n    \n    return -1  # Não encontrou\n```\n\n## Implementação Recursiva\n\n```python\ndef busca_binaria_recursiva(array, alvo, esquerda=0, direita=None):\n    if direita is None:\n        direita = len(array) - 1\n    \n    # Caso base: não encontrou\n    if esquerda > direita:\n        return -1\n    \n    meio = (esquerda + direita) // 2\n    \n    if array[meio] == alvo:\n        return meio\n    elif array[meio] < alvo:\n        return busca_binaria_recursiva(array, alvo, meio + 1, direita)\n    else:\n        return busca_binaria_recursiva(array, alvo, esquerda, meio - 1)\n```\n\n## Variações Importantes\n\n```python\n# Encontrar primeira ocorrência\ndef primeira_ocorrencia(array, alvo):\n    esquerda, direita = 0, len(array) - 1\n    resultado = -1\n    \n    while esquerda <= direita:\n        meio = (esquerda + direita) // 2\n        \n        if array[meio] == alvo:\n            resultado = meio\n            direita = meio - 1  # Continuar buscando à esquerda\n        elif array[meio] < alvo:\n            esquerda = meio + 1\n        else:\n            direita = meio - 1\n    \n    return resultado\n\n# Encontrar última ocorrência\ndef ultima_ocorrencia(array, alvo):\n    esquerda, direita = 0, len(array) - 1\n    resultado = -1\n    \n    while esquerda <= direita:\n        meio = (esquerda + direita) // 2\n        \n        if array[meio] == alvo:\n            resultado = meio\n            esquerda = meio + 1  # Continuar buscando à direita\n        elif array[meio] < alvo:\n            esquerda = meio + 1\n        else:\n            direita = meio - 1\n    \n    return resultado\n\n# Buscar ponto de inserção\ndef ponto_insercao(array, alvo):\n    """Retorna índice onde alvo deveria ser inserido para manter ordem"""\n    esquerda, direita = 0, len(array)\n    \n    while esquerda < direita:\n        meio = (esquerda + direita) // 2\n        if array[meio] < alvo:\n            esquerda = meio + 1\n        else:\n            direita = meio\n    \n    return esquerda\n```\n\n## Análise\n\n**Tempo:** O(log n) em todos os casos\n**Espaço:** \n- Iterativa: O(1)\n- Recursiva: O(log n) - stack\n\n## Armadilha Comum: Overflow\n\n```python\n# ❌ ERRADO - pode causar overflow em outras linguagens\nmeio = (esquerda + direita) // 2\n\n# ✅ CORRETO - evita overflow\nmeio = esquerda + (direita - esquerda) // 2\n```\n\nEm Python não é problema, mas em Java/C++ com inteiros grandes pode estourar!',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Busca'),
  'intermediario',
  45,
  2;

-- ==============================================
-- AULAS: ESTRUTURAS DE DADOS
-- ==============================================

-- Aula 10: Arrays e Listas
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Arrays e Listas: Estruturas Fundamentais',
  'Entenda as diferenças e complexidades de operações em arrays e listas.',
  E'# Arrays e Listas\n\n## Arrays (Vetores)\n\nEstrutura de dados contígua na memória com tamanho fixo.\n\n```python\n# Python usa listas dinâmicas, mas o conceito:\nimport array\n\n# Array de inteiros\narray_int = array.array(\'i\', [1, 2, 3, 4, 5])\n\n# Acesso direto - O(1)\nprint(array_int[2])  # 3\n\n# NumPy para arrays de verdade\nimport numpy as np\nnp_array = np.array([1, 2, 3, 4, 5])\n```\n\n## Listas Python (Dynamic Arrays)\n\nArrays dinâmicos que crescem automaticamente.\n\n```python\nlista = [1, 2, 3]\n\n# Acesso - O(1)\nprint(lista[1])  # 2\n\n# Modificação - O(1)\nlista[1] = 10\n\n# Append - O(1) amortizado\nlista.append(4)\n\n# Insert no início - O(n)\nlista.insert(0, 0)  # Precisa mover todos elementos\n\n# Insert no meio - O(n)\nlista.insert(2, 99)  # Move metade dos elementos\n\n# Delete - O(n)\ndel lista[1]  # Move elementos para preencher buraco\n\n# Pop do final - O(1)\nlista.pop()\n\n# Pop do início - O(n)\nlista.pop(0)\n\n# Search - O(n)\nif 99 in lista:\n    print("Encontrado!")\n```\n\n## Complexidade de Operações\n\n| Operação | Array/Lista | Lista Ligada |\n|----------|-------------|---------------|\n| Acesso (index) | O(1) | O(n) |\n| Busca | O(n) | O(n) |\n| Insert início | O(n) | O(1) |\n| Insert fim | O(1)* | O(1)** |\n| Delete início | O(n) | O(1) |\n| Delete fim | O(1) | O(n)** |\n\n*Amortizado  \n**Com ponteiro para fim: O(1)\n\n## Listas Ligadas\n\n```python\nclass No:\n    def __init__(self, valor):\n        self.valor = valor\n        self.proximo = None\n\nclass ListaLigada:\n    def __init__(self):\n        self.cabeca = None\n    \n    def inserir_inicio(self, valor):\n        """O(1)"""\n        novo = No(valor)\n        novo.proximo = self.cabeca\n        self.cabeca = novo\n    \n    def buscar(self, valor):\n        """O(n)"""\n        atual = self.cabeca\n        while atual:\n            if atual.valor == valor:\n                return True\n            atual = atual.proximo\n        return False\n    \n    def remover(self, valor):\n        """O(n)"""\n        if not self.cabeca:\n            return False\n        \n        # Remover da cabeça\n        if self.cabeca.valor == valor:\n            self.cabeca = self.cabeca.proximo\n            return True\n        \n        # Remover do meio/fim\n        atual = self.cabeca\n        while atual.proximo:\n            if atual.proximo.valor == valor:\n                atual.proximo = atual.proximo.proximo\n                return True\n            atual = atual.proximo\n        \n        return False\n```\n\n## Quando Usar Cada Uma?\n\n**Use Arrays/Listas quando:**\n- Precisa acesso aleatório rápido\n- Tamanho é relativamente estável\n- Iterações frequentes\n- Cache locality importa\n\n**Use Listas Ligadas quando:**\n- Muitas inserções/remoções no início\n- Tamanho varia muito\n- Não precisa acesso aleatório\n- Implementando pilhas/filas',
  (SELECT id FROM public.topicos WHERE nome = 'Estruturas de Dados'),
  'iniciante',
  50,
  1;

-- ==============================================
-- AULAS: PROGRAMAÇÃO DINÂMICA
-- ==============================================

-- Aula 11: Introdução à Programação Dinâmica
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Programação Dinâmica: Otimização com Memoização',
  'Aprenda a técnica fundamental para otimizar algoritmos recursivos.',
  E'# Programação Dinâmica\n\n## O que é?\n\nTécnica de otimização que resolve problemas complexos dividindo em subproblemas mais simples e **armazenando** os resultados para evitar recálculos.\n\n## Quando Usar?\n\n1. **Subestrutura Ótima:** solução ótima contém soluções ótimas dos subproblemas\n2. **Subproblemas Sobrepostos:** mesmos subproblemas são resolvidos múltiplas vezes\n\n## Exemplo Clássico: Fibonacci\n\n### Recursão Ingênua - O(2ⁿ)\n\n```python\ndef fib_recursivo(n):\n    if n <= 1:\n        return n\n    return fib_recursivo(n-1) + fib_recursivo(n-2)\n\n# fib(5) calcula fib(3) DUAS vezes!\n# fib(3) calcula fib(2) DUAS vezes!\n# Explosão exponencial!\n```\n\n### Com Memoização (Top-Down) - O(n)\n\n```python\ndef fib_memo(n, memo={}):\n    if n in memo:\n        return memo[n]  # Já calculado!\n    \n    if n <= 1:\n        return n\n    \n    memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)\n    return memo[n]\n\n# Usando decorator\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib_cache(n):\n    if n <= 1:\n        return n\n    return fib_cache(n-1) + fib_cache(n-2)\n```\n\n### Tabulação (Bottom-Up) - O(n)\n\n```python\ndef fib_tabular(n):\n    if n <= 1:\n        return n\n    \n    # Construir tabela de baixo para cima\n    dp = [0] * (n + 1)\n    dp[1] = 1\n    \n    for i in range(2, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    \n    return dp[n]\n```\n\n### Otimizado em Espaço - O(n) tempo, O(1) espaço\n\n```python\ndef fib_otimizado(n):\n    if n <= 1:\n        return n\n    \n    anterior, atual = 0, 1\n    \n    for _ in range(2, n + 1):\n        anterior, atual = atual, anterior + atual\n    \n    return atual\n```\n\n## Comparação de Performance\n\n```python\nimport time\n\n# Recursivo: fib(35) = ~5 segundos\n# Memoizado: fib(35) = ~0.000001 segundos\n# Diferença de 5 MILHÕES de vezes!\n```\n\n## Padrão Geral\n\n```python\ndef dp_problema(entrada):\n    # 1. Definir tabela DP\n    dp = inicializar_tabela()\n    \n    # 2. Casos base\n    dp[0] = valor_base\n    \n    # 3. Preencher tabela\n    for i in range(1, tamanho):\n        dp[i] = funcao_transicao(dp[i-1], dp[i-2], ...)\n    \n    # 4. Retornar resultado\n    return dp[-1]\n```',
  (SELECT id FROM public.topicos WHERE nome = 'Programação Dinâmica'),
  'avancado',
  60,
  1;

-- ==============================================
-- AULAS: ALGORITMOS EM GRAFOS
-- ==============================================

-- Aula 12: Introdução a Grafos
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'Grafos: Conceitos e Representações',
  'Aprenda o que são grafos e como representá-los.',
  E'# Introdução a Grafos\n\n## O que é um Grafo?\n\nEstrutura que representa relações entre objetos:\n- **Vértices (nós):** os objetos\n- **Arestas:** as conexões entre objetos\n\n## Tipos de Grafos\n\n### Direcionado vs Não-Direcionado\n\n```\nNão-Direcionado:     Direcionado (Dígrafo):\n    A --- B              A --> B\n    |     |              ↓     ↑\n    C --- D              C <-- D\n```\n\n### Ponderado vs Não-Ponderado\n\n```\nNão-Ponderado:       Ponderado:\n    A --- B              A -5- B\n    |     |              |     |\n    C --- D              3     7\n                         |     |\n                         C -2- D\n```\n\n## Representações\n\n### 1. Lista de Adjacências - Mais Usado\n\n```python\nclass Grafo:\n    def __init__(self):\n        self.adjacencias = {}\n    \n    def adicionar_vertice(self, v):\n        if v not in self.adjacencias:\n            self.adjacencias[v] = []\n    \n    def adicionar_aresta(self, v1, v2, peso=1):\n        self.adicionar_vertice(v1)\n        self.adicionar_vertice(v2)\n        self.adjacencias[v1].append((v2, peso))\n        # Se não-direcionado:\n        # self.adjacencias[v2].append((v1, peso))\n\n# Exemplo de uso:\ngrafo = Grafo()\ngrafo.adicionar_aresta(\'A\', \'B\', 5)\ngrafo.adicionar_aresta(\'A\', \'C\', 3)\ngrafo.adicionar_aresta(\'B\', \'D\', 7)\ngrafo.adicionar_aresta(\'C\', \'D\', 2)\n\nprint(grafo.adjacencias)\n# {\'A\': [(\'B\', 5), (\'C\', 3)],\n#  \'B\': [(\'D\', 7)],\n#  \'C\': [(\'D\', 2)],\n#  \'D\': []}\n```\n\n**Complexidade:**\n- Espaço: O(V + E)\n- Checar aresta: O(grau do vértice)\n- Iterar vizinhos: O(grau do vértice)\n\n### 2. Matriz de Adjacências\n\n```python\nclass GrafoMatriz:\n    def __init__(self, num_vertices):\n        self.n = num_vertices\n        self.matriz = [[0] * num_vertices for _ in range(num_vertices)]\n    \n    def adicionar_aresta(self, v1, v2, peso=1):\n        self.matriz[v1][v2] = peso\n        # Se não-direcionado:\n        # self.matriz[v2][v1] = peso\n    \n    def tem_aresta(self, v1, v2):\n        return self.matriz[v1][v2] != 0\n\n# Exemplo:\ngrafo = GrafoMatriz(4)  # A=0, B=1, C=2, D=3\ngrafo.adicionar_aresta(0, 1, 5)  # A -> B (peso 5)\ngrafo.adicionar_aresta(0, 2, 3)  # A -> C (peso 3)\n\n# Matriz resultante:\n#    A  B  C  D\n# A [0, 5, 3, 0]\n# B [0, 0, 0, 0]\n# C [0, 0, 0, 0]\n# D [0, 0, 0, 0]\n```\n\n**Complexidade:**\n- Espaço: O(V²)\n- Checar aresta: O(1)\n- Iterar vizinhos: O(V)\n\n## Quando Usar Cada Uma?\n\n**Lista de Adjacências:**\n- Grafos esparsos (poucas arestas)\n- Precisa iterar por vizinhos frequentemente\n- Memória é limitada\n\n**Matriz de Adjacências:**\n- Grafos densos (muitas arestas)\n- Precisa checar existência de arestas rapidamente\n- Algoritmos que precisam de acesso aleatório',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
  'intermediario',
  45,
  1;

-- Aula 13: DFS e BFS
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
SELECT
  'DFS e BFS: Algoritmos de Travessia',
  'Aprenda os dois algoritmos fundamentais para percorrer grafos.',
  E'# DFS (Depth-First Search) e BFS (Breadth-First Search)\n\n## DFS - Busca em Profundidade\n\nExplora o máximo possível por um caminho antes de retroceder.\n\n### Implementação Recursiva\n\n```python\ndef dfs_recursivo(grafo, inicio, visitados=None):\n    if visitados is None:\n        visitados = set()\n    \n    visitados.add(inicio)\n    print(inicio, end=\' \')\n    \n    for vizinho, _ in grafo.adjacencias.get(inicio, []):\n        if vizinho not in visitados:\n            dfs_recursivo(grafo, vizinho, visitados)\n    \n    return visitados\n```\n\n### Implementação Iterativa (com Stack)\n\n```python\ndef dfs_iterativo(grafo, inicio):\n    visitados = set()\n    pilha = [inicio]\n    \n    while pilha:\n        vertice = pilha.pop()  # LIFO - Last In First Out\n        \n        if vertice not in visitados:\n            visitados.add(vertice)\n            print(vertice, end=\' \')\n            \n            # Adicionar vizinhos não visitados\n            for vizinho, _ in grafo.adjacencias.get(vertice, []):\n                if vizinho not in visitados:\n                    pilha.append(vizinho)\n    \n    return visitados\n```\n\n**Complexidade DFS:**\n- Tempo: O(V + E)\n- Espaço: O(V) - stack/recursão\n\n## BFS - Busca em Largura\n\nExplora todos os vizinhos antes de ir para o próximo nível.\n\n### Implementação com Fila\n\n```python\nfrom collections import deque\n\ndef bfs(grafo, inicio):\n    visitados = set([inicio])\n    fila = deque([inicio])\n    \n    while fila:\n        vertice = fila.popleft()  # FIFO - First In First Out\n        print(vertice, end=\' \')\n        \n        for vizinho, _ in grafo.adjacencias.get(vertice, []):\n            if vizinho not in visitados:\n                visitados.add(vizinho)\n                fila.append(vizinho)\n    \n    return visitados\n```\n\n**Complexidade BFS:**\n- Tempo: O(V + E)\n- Espaço: O(V) - fila\n\n## BFS com Distâncias\n\n```python\ndef bfs_distancias(grafo, inicio):\n    distancias = {inicio: 0}\n    fila = deque([inicio])\n    \n    while fila:\n        vertice = fila.popleft()\n        dist_atual = distancias[vertice]\n        \n        for vizinho, _ in grafo.adjacencias.get(vertice, []):\n            if vizinho not in distancias:\n                distancias[vizinho] = dist_atual + 1\n                fila.append(vizinho)\n    \n    return distancias\n```\n\n## Aplicações\n\n### DFS:\n- Detectar ciclos\n- Ordenação topológica\n- Encontrar componentes conexos\n- Resolver labirintos\n- Gerar permutações\n\n### BFS:\n- Menor caminho (grafos não ponderados)\n- Árvore geradora mínima\n- Teste de bipartição\n- Crawlers web\n- Sistemas de recomendação\n\n## Comparação Visual\n\n```\nGrafo:       DFS:           BFS:\n    1        1              1\n   / \\       ↓              ↓\n  2   3      2 → 4 → 5      2 → 3\n / \\          ↓              ↓    ↓\n4   5         3              4    5\n\nOrdem DFS: 1, 2, 4, 5, 3\nOrdem BFS: 1, 2, 3, 4, 5\n```',
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos em Grafos'),
  'intermediario',
  55,
  2;

-- ==============================================
-- EXERCÍCIOS: BIG O NOTATION
-- ==============================================

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation'),
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'Identificar Complexidade O(1)',
  E'Qual é a complexidade do seguinte código?\n\n```python\ndef primeira_soma(array):\n    if len(array) < 2:\n        return 0\n    return array[0] + array[1]\n```\n\nJustifique sua resposta.',
  'iniciante',
  'Pense em quantas operações são executadas independentemente do tamanho do array.',
  E'**Resposta: O(1)**\n\nO código executa um número constante de operações:\n1. Verifica o tamanho do array - O(1)\n2. Acessa array[0] - O(1)\n3. Acessa array[1] - O(1)\n4. Soma dois números - O(1)\n5. Retorna resultado - O(1)\n\nIndependentemente do tamanho do array (10, 100, 1000 elementos), sempre faz as mesmas operações. Portanto, é O(1) - tempo constante.',
  1;

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Complexidades Comuns: O(1), O(n), O(n²)'),
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'Analisar Loop Aninhado',
  E'Analise a complexidade do código abaixo:\n\n```python\ndef matriz_identidade(n):\n    matriz = []\n    for i in range(n):\n        linha = []\n        for j in range(n):\n            if i == j:\n                linha.append(1)\n            else:\n                linha.append(0)\n        matriz.append(linha)\n    return matriz\n```\n\nQual a complexidade de tempo e espaço?',
  'iniciante',
  'Conte quantas vezes o loop mais interno executa.',
  E'**Tempo: O(n²)**\n**Espaço: O(n²)**\n\n**Análise de Tempo:**\n- Loop externo: n iterações\n- Loop interno: n iterações para cada iteração do externo\n- Total: n × n = n² operações\n\n**Análise de Espaço:**\n- Criamos uma matriz n × n\n- Total de n² elementos armazenados\n- Portanto, O(n²) de espaço auxiliar',
  2;

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Complexidade Logarítmica: O(log n)'),
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'Implementar Busca Binária',
  E'Implemente a busca binária e analise sua complexidade:\n\n```python\ndef busca_binaria(array, alvo):\n    # Seu código aqui\n    pass\n```\n\nTeste com: array = [1, 3, 5, 7, 9, 11, 13], alvo = 7',
  'intermediario',
  'A cada iteração, divida o espaço de busca pela metade.',
  E'```python\ndef busca_binaria(array, alvo):\n    esquerda, direita = 0, len(array) - 1\n    \n    while esquerda <= direita:\n        meio = (esquerda + direita) // 2\n        \n        if array[meio] == alvo:\n            return meio\n        elif array[meio] < alvo:\n            esquerda = meio + 1\n        else:\n            direita = meio - 1\n    \n    return -1\n\n# Teste\narray = [1, 3, 5, 7, 9, 11, 13]\nprint(busca_binaria(array, 7))  # Output: 3\n```\n\n**Complexidade: O(log n)**\n\nA cada iteração, eliminamos metade dos elementos:\n- Iteração 1: n elementos\n- Iteração 2: n/2 elementos\n- Iteração 3: n/4 elementos\n- ...\n- Iteração k: 1 elemento\n\nn / 2^k = 1 → k = log₂(n)\n\nPortanto, O(log n) iterações.',
  3;

-- ==============================================
-- EXERCÍCIOS: ORDENAÇÃO
-- ==============================================

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Bubble Sort: O Algoritmo Mais Simples'),
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
  'Otimizar Bubble Sort',
  E'O Bubble Sort básico sempre faz n² comparações. Adicione uma otimização para parar cedo se o array já estiver ordenado.\n\n```python\ndef bubble_sort(array):\n    n = len(array)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if array[j] > array[j + 1]:\n                array[j], array[j + 1] = array[j + 1], array[j]\n    return array\n```',
  'iniciante',
  'Use uma flag para detectar se houve alguma troca na passada.',
  E'```python\ndef bubble_sort_otimizado(array):\n    n = len(array)\n    \n    for i in range(n):\n        trocou = False  # Flag de otimização\n        \n        for j in range(0, n - i - 1):\n            if array[j] > array[j + 1]:\n                array[j], array[j + 1] = array[j + 1], array[j]\n                trocou = True\n        \n        # Se não houve trocas, array já está ordenado\n        if not trocou:\n            break\n    \n    return array\n\n# Teste\nprint(bubble_sort_otimizado([1, 2, 3, 4, 5]))  # 1 passada apenas!\nprint(bubble_sort_otimizado([5, 2, 8, 1, 9]))  # Várias passadas\n```\n\n**Complexidade:**\n- Melhor caso: O(n) - array já ordenado\n- Pior caso: O(n²) - array em ordem reversa\n- Caso médio: O(n²)',
  1;

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Merge Sort: Dividir e Conquistar'),
  (SELECT id FROM public.topicos WHERE nome = 'Algoritmos de Ordenação'),
  'Implementar Merge Sort',
  E'Implemente o Merge Sort completo, incluindo a função merge:\n\n```python\ndef merge_sort(array):\n    # Seu código aqui\n    pass\n\ndef merge(esquerda, direita):\n    # Seu código aqui\n    pass\n```',
  'intermediario',
  'Divida recursivamente até ter arrays de tamanho 1, depois mescle-os ordenadamente.',
  E'```python\ndef merge_sort(array):\n    # Caso base: array de tamanho 0 ou 1\n    if len(array) <= 1:\n        return array\n    \n    # Dividir\n    meio = len(array) // 2\n    esquerda = merge_sort(array[:meio])\n    direita = merge_sort(array[meio:])\n    \n    # Conquistar (combinar)\n    return merge(esquerda, direita)\n\ndef merge(esquerda, direita):\n    resultado = []\n    i = j = 0\n    \n    # Mesclar enquanto ambos tem elementos\n    while i < len(esquerda) and j < len(direita):\n        if esquerda[i] <= direita[j]:\n            resultado.append(esquerda[i])\n            i += 1\n        else:\n            resultado.append(direita[j])\n            j += 1\n    \n    # Adicionar elementos restantes\n    resultado.extend(esquerda[i:])\n    resultado.extend(direita[j:])\n    \n    return resultado\n\n# Teste\narray = [38, 27, 43, 3, 9, 82, 10]\nprint(merge_sort(array))  # [3, 9, 10, 27, 38, 43, 82]\n```\n\n**Complexidade:**\n- Tempo: O(n log n) em todos os casos\n- Espaço: O(n) para arrays auxiliares',
  2;

-- ==============================================
-- EXERCÍCIOS: PROGRAMAÇÃO DINÂMICA
-- ==============================================

INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Programação Dinâmica: Otimização com Memoização'),
  (SELECT id FROM public.topicos WHERE nome = 'Programação Dinâmica'),
  'Problema da Escada',
  E'Você está subindo uma escada com n degraus. A cada passo, você pode subir 1 ou 2 degraus. De quantas maneiras distintas você pode chegar ao topo?\n\nExemplo:\n- n = 2: 2 maneiras (1+1, 2)\n- n = 3: 3 maneiras (1+1+1, 1+2, 2+1)\n\nImplemente usando programação dinâmica.',
  'avancado',
  'Este problema é similar ao Fibonacci. Para chegar ao degrau n, você pode vir do degrau n-1 ou n-2.',
  E'```python\n# Solução 1: Top-Down com Memoização\ndef subir_escada_memo(n, memo={}):\n    if n in memo:\n        return memo[n]\n    \n    if n <= 2:\n        return n\n    \n    memo[n] = subir_escada_memo(n-1, memo) + subir_escada_memo(n-2, memo)\n    return memo[n]\n\n# Solução 2: Bottom-Up (Tabulação)\ndef subir_escada_tabular(n):\n    if n <= 2:\n        return n\n    \n    dp = [0] * (n + 1)\n    dp[1] = 1\n    dp[2] = 2\n    \n    for i in range(3, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    \n    return dp[n]\n\n# Solução 3: Otimizada em Espaço\ndef subir_escada_otimizado(n):\n    if n <= 2:\n        return n\n    \n    anterior, atual = 1, 2\n    \n    for _ in range(3, n + 1):\n        anterior, atual = atual, anterior + atual\n    \n    return atual\n\n# Testes\nprint(subir_escada_tabular(2))   # 2\nprint(subir_escada_tabular(3))   # 3\nprint(subir_escada_tabular(5))   # 8\nprint(subir_escada_tabular(10))  # 89\n```\n\n**Análise:**\n- Recursivo puro: O(2ⁿ) tempo\n- Com memoização: O(n) tempo, O(n) espaço\n- Tabulação: O(n) tempo, O(n) espaço\n- Otimizado: O(n) tempo, O(1) espaço',
  1;

COMMENT ON COLUMN public.aulas.conteudo IS 'Conteúdo completo da aula em Markdown';
COMMENT ON COLUMN public.exercicios.enunciado IS 'Descrição completa do exercício em Markdown';
COMMENT ON COLUMN public.exercicios.solucao IS 'Solução detalhada do exercício em Markdown';
