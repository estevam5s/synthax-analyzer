-- ========================================================
-- MIGRATION: Popular Sistema Completo de Algoritmos
-- Versão: 2.0 - Completa e Robusta
-- ========================================================

-- Verificar se as tabelas necessárias existem
DO $$
BEGIN
  -- Verificar tabela topicos
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'topicos') THEN
    RAISE EXCEPTION 'ERRO: Tabela "topicos" não existe. Execute primeiro: 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;

  -- Verificar tabela aulas
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'aulas') THEN
    RAISE EXCEPTION 'ERRO: Tabela "aulas" não existe. Execute primeiro: 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;

  -- Verificar tabela exercicios
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'exercicios') THEN
    RAISE EXCEPTION 'ERRO: Tabela "exercicios" não existe. Execute primeiro: 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;

  RAISE NOTICE '✓ Todas as tabelas necessárias existem. Iniciando população...';
END $$;

-- ========================================================
-- LIMPAR DADOS ANTIGOS (SE EXISTIREM)
-- ========================================================
DO $$
BEGIN
  -- Deletar exercícios antigos
  DELETE FROM public.exercicios WHERE titulo LIKE '%Big O%' OR titulo LIKE '%Ordenação%' OR titulo LIKE '%Busca%';

  -- Deletar aulas antigas de algoritmos
  DELETE FROM public.aulas WHERE titulo LIKE '%Big O%' OR titulo LIKE '%Ordenação%' OR titulo LIKE '%Busca%' OR titulo LIKE '%Grafos%' OR titulo LIKE '%Dinâmica%';

  RAISE NOTICE '✓ Dados antigos removidos (se existiam)';
END $$;

-- ========================================================
-- PARTE 1: BIG O NOTATION (9 AULAS)
-- ========================================================

-- Aula 1: Introdução ao Big O
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa)
SELECT
  'Introdução ao Big O Notation',
  'Entenda o que é Big O Notation e por que ela é fundamental para análise de algoritmos.',
  E'# Introdução ao Big O Notation

## O que é Big O?

Big O Notation é uma notação matemática usada para descrever o **comportamento limite** de uma função. Na ciência da computação, usamos para analisar a eficiência de algoritmos em termos de:

- **Tempo de execução** (complexidade temporal)
- **Uso de memória** (complexidade espacial)

## Por que é importante?

1. **Comparação objetiva**: Permite comparar algoritmos independentemente de hardware
2. **Previsibilidade**: Ajuda a prever como o algoritmo se comportará com entradas grandes
3. **Decisões informadas**: Essencial para escolher o algoritmo certo
4. **Otimização**: Identifica gargalos de performance

## Exemplo Básico

```python
def busca_linear(array, alvo):
    for i in range(len(array)):
        if array[i] == alvo:
            return i
    return -1
```

**Análise:**
- No melhor caso: O(1) - encontra na primeira posição
- No pior caso: O(n) - precisa verificar todos os n elementos
- Big O sempre considera o **pior caso**: O(n)

## Foco no Pior Caso

Analisamos o pior caso porque:
- Garante um **limite superior** de performance
- Evita surpresas em produção
- É mais útil para planejamento de capacidade

## Notação Formal

f(n) = O(g(n)) se existem constantes c e n₀ tais que:
f(n) ≤ c · g(n) para todo n ≥ n₀

Na prática: **ignoramos constantes e termos menores**.

Exemplo: 3n² + 5n + 10 = O(n²)',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'iniciante',
  30,
  1,
  true;

-- Aula 2: Complexidade O(1) - Constante
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa)
SELECT
  'Complexidade O(1) - Tempo Constante',
  'Operações que executam em tempo constante, independente do tamanho da entrada.',
  E'# Complexidade O(1) - Constante

## Definição

Operações que levam o **mesmo tempo** independente do tamanho da entrada.

## Características

- Tempo de execução fixo
- Não depende de loops
- Acesso direto a elementos

## Exemplos em Python

```python
# Acesso a elemento de array por índice
def primeiro_elemento(array):
    return array[0]  # O(1)

# Acesso a dicionário/hash table
def buscar_dict(dicionario, chave):
    return dicionario[chave]  # O(1)

# Operações matemáticas simples
def somar(a, b):
    return a + b  # O(1)

# Adicionar ao final de lista (amortizado)
def adicionar(lista, elemento):
    lista.append(elemento)  # O(1) amortizado

# Operações com pilha
pilha = []
pilha.append(5)    # O(1) - push
pilha.pop()        # O(1) - pop
```

## Estruturas de Dados com O(1)

| Operação | Estrutura | Complexidade |
|----------|-----------|--------------|
| Acesso por índice | Array | O(1) |
| Inserir no topo | Pilha | O(1) |
| Remover do topo | Pilha | O(1) |
| Enfileirar | Fila | O(1) |
| Desenfileirar | Fila | O(1) |
| Buscar chave | Hash Table | O(1) médio |

## Exemplo Prático

```python
class Cache:
    def __init__(self):
        self.cache = {}

    def get(self, key):
        """O(1) - Busca em hash table"""
        return self.cache.get(key)

    def set(self, key, value):
        """O(1) - Inserção em hash table"""
        self.cache[key] = value

# Uso
cache = Cache()
cache.set("user_123", {"name": "João"})  # O(1)
user = cache.get("user_123")              # O(1)
```

## ⚠️ Cuidado com "Constantes Grandes"

```python
# Ainda é O(1), mas lento na prática
def funcao_lenta():
    soma = 0
    for i in range(1000000):  # Loop fixo, não depende de n
        soma += i
    return soma
```

Embora seja tecnicamente O(1), a constante é muito grande!',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'iniciante',
  25,
  2,
  true;

-- Aula 3: Complexidade O(n) - Linear
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa)
SELECT
  'Complexidade O(n) - Tempo Linear',
  'Algoritmos onde o tempo cresce proporcionalmente ao tamanho da entrada.',
  E'# Complexidade O(n) - Linear

## Definição

O tempo de execução cresce **proporcionalmente** ao tamanho da entrada n.

## Características

- Um loop percorrendo n elementos
- Cada elemento é processado uma vez
- Dobrando n, dobramos o tempo

## Exemplos Comuns

```python
# Busca linear
def busca_linear(array, alvo):
    for elemento in array:  # n iterações
        if elemento == alvo:
            return True
    return False

# Soma de elementos
def soma_array(array):
    total = 0
    for num in array:  # n iterações
        total += num
    return total

# Encontrar máximo
def encontrar_maximo(array):
    if not array:
        return None

    maximo = array[0]
    for num in array[1:]:  # n-1 iterações = O(n)
        if num > maximo:
            maximo = num
    return maximo

# Imprimir elementos
def imprimir_todos(array):
    for elemento in array:  # n iterações
        print(elemento)
```

## Operações O(n) em Estruturas

```python
# Verificar se elemento existe em lista
5 in [1, 2, 3, 4, 5]  # O(n)

# Contar ocorrências
lista.count(elemento)  # O(n)

# Remover elemento
lista.remove(elemento)  # O(n) - precisa encontrar

# Converter string para lista
list("hello")  # O(n)

# Copiar lista
nova_lista = lista[:]  # O(n)
```

## Múltiplos Loops (mas ainda O(n))

```python
def processar(array):
    # Loop 1
    for x in array:  # O(n)
        print(x)

    # Loop 2
    for x in array:  # O(n)
        print(x * 2)

    # Total: O(n) + O(n) = O(2n) = O(n)
```

**Regra:** Constantes são ignoradas! O(2n) = O(n)

## Crescimento Linear

```
n = 10    → 10 operações
n = 100   → 100 operações
n = 1000  → 1000 operações
n = 10000 → 10000 operações
```

Crescimento **previsível e escalável** para milhões de elementos.',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'iniciante',
  30,
  3,
  true;

-- Aula 4: Complexidade O(n²) - Quadrática
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa)
SELECT
  'Complexidade O(n²) - Tempo Quadrático',
  'Loops aninhados e algoritmos que crescem quadraticamente.',
  E'# Complexidade O(n²) - Quadrática

## Definição

O tempo cresce com o **quadrado** do tamanho da entrada.

**Perigo:** Dobrar n **quadruplica** o tempo de execução!

## Padrão Comum: Loops Aninhados

```python
# Comparar todos os pares
def comparar_pares(array):
    for i in range(len(array)):      # n iterações
        for j in range(len(array)):  # n iterações para cada i
            if i != j and array[i] == array[j]:
                print(f"Par encontrado: {array[i]}")

# Total: n × n = n² operações
```

## Exemplos Clássicos

### Bubble Sort
```python
def bubble_sort(array):
    n = len(array)
    for i in range(n):           # n iterações
        for j in range(n - i - 1):  # ~n iterações
            if array[j] > array[j + 1]:
                array[j], array[j + 1] = array[j + 1], array[j]
    return array

# O(n²) no pior caso
```

### Selection Sort
```python
def selection_sort(array):
    for i in range(len(array)):              # n iterações
        min_idx = i
        for j in range(i + 1, len(array)):  # n-i iterações
            if array[j] < array[min_idx]:
                min_idx = j
        array[i], array[min_idx] = array[min_idx], array[i]
    return array

# O(n²) sempre
```

### Verificar Duplicatas (abordagem ingênua)
```python
def tem_duplicatas(array):
    for i in range(len(array)):
        for j in range(i + 1, len(array)):
            if array[i] == array[j]:
                return True
    return False

# O(n²) - Existe solução O(n) com set!
```

## Crescimento Explosivo

```
n = 10     → 100 operações
n = 100    → 10,000 operações
n = 1,000  → 1,000,000 operações
n = 10,000 → 100,000,000 operações (!!)
```

**Impraticável** para n > 10,000 na maioria dos casos.

## Como Evitar O(n²)?

### Antes (O(n²)):
```python
def tem_duplicatas_lento(array):
    for i in range(len(array)):
        for j in range(i + 1, len(array)):
            if array[i] == array[j]:
                return True
    return False
```

### Depois (O(n)):
```python
def tem_duplicatas_rapido(array):
    vistos = set()
    for elemento in array:  # O(n)
        if elemento in vistos:  # O(1)
            return True
        vistos.add(elemento)  # O(1)
    return False
```

## Quando O(n²) é Aceitável?

- Arrays muito pequenos (n < 100)
- Código que roda raramente
- Simplicidade é mais importante que performance
- Não há alternativa melhor para o problema específico',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'intermediario',
  40,
  4,
  true;

-- Continuando com mais aulas...
-- Aula 5: O(log n) - Logarítmica
INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem, ativa)
SELECT
  'Complexidade O(log n) - Logarítmica',
  'Algoritmos extremamente eficientes que dividem o problema pela metade.',
  E'# Complexidade O(log n) - Logarítmica

## Definição

Algoritmos onde o problema é **dividido pela metade** a cada passo.

**Característica:** Muito eficiente! log₂(1,000,000) ≈ 20 operações

## Busca Binária - Exemplo Clássico

```python
def busca_binaria(array_ordenado, alvo):
    esquerda, direita = 0, len(array_ordenado) - 1

    while esquerda <= direita:
        meio = (esquerda + direita) // 2

        if array_ordenado[meio] == alvo:
            return meio  # Encontrou!
        elif array_ordenado[meio] < alvo:
            esquerda = meio + 1  # Descarta metade esquerda
        else:
            direita = meio - 1   # Descarta metade direita

    return -1  # Não encontrou

# Em cada iteração, reduzimos o espaço de busca pela metade
# n → n/2 → n/4 → n/8 → ... → 1
# Número de passos: log₂(n)
```

## Crescimento Logarítmico

```
n = 10        → ~3 operações
n = 100       → ~7 operações
n = 1,000     → ~10 operações
n = 1,000,000 → ~20 operações (!!)
```

**Escala incrivelmente bem!**

## Outros Exemplos

### Árvore Binária de Busca Balanceada
```python
class No:
    def __init__(self, valor):
        self.valor = valor
        self.esquerda = None
        self.direita = None

def buscar_arvore(raiz, valor):
    if raiz is None or raiz.valor == valor:
        return raiz

    if valor < raiz.valor:
        return buscar_arvore(raiz.esquerda, valor)  # Metade esquerda
    else:
        return buscar_arvore(raiz.direita, valor)   # Metade direita

# O(log n) se a árvore estiver balanceada
```

### Encontrar Ponto de Rotação
```python
def encontrar_rotacao(array):
    """
    Array rotacionado: [4,5,6,7,1,2,3]
    Encontrar o índice do menor elemento
    """
    esquerda, direita = 0, len(array) - 1

    while esquerda < direita:
        meio = (esquerda + direita) // 2

        if array[meio] > array[direita]:
            esquerda = meio + 1
        else:
            direita = meio

    return esquerda

# O(log n)
```

## Por Que Funciona?

```
Iteração 1: n elementos      → Verifica 1 elemento
Iteração 2: n/2 elementos    → Verifica 1 elemento
Iteração 3: n/4 elementos    → Verifica 1 elemento
...
Iteração k: 1 elemento       → Verifica 1 elemento

n / 2^k = 1
2^k = n
k = log₂(n)
```

## Quando Encontramos O(log n)?

- Busca binária
- Árvores balanceadas (AVL, Red-Black)
- Heaps (inserção/remoção)
- Algoritmos de divisão e conquista que descartam metade dos dados',
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'intermediario',
  35,
  5,
  true;

-- Continue com o resto do código na próxima parte...

RAISE NOTICE '✓ Primeiras 5 aulas criadas com sucesso!';
