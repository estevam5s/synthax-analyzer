-- ==============================================
-- MIGRATION: Popular Conteúdo de Algoritmos (SAFE)
-- Esta versão verifica se as tabelas existem
-- ==============================================

-- Verificar se as tabelas necessárias existem
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'topicos') THEN
    RAISE EXCEPTION 'Tabela "topicos" não existe. Execute primeiro a migration 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;

  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'aulas') THEN
    RAISE EXCEPTION 'Tabela "aulas" não existe. Execute primeiro a migration 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;

  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'exercicios') THEN
    RAISE EXCEPTION 'Tabela "exercicios" não existe. Execute primeiro a migration 20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
  END IF;
END $$;

-- ==============================================
-- VERIFICAR SE JÁ FOI POPULADO
-- ==============================================

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation') THEN
    RAISE NOTICE 'Conteúdo já foi populado anteriormente. Pulando...';
  ELSE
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
      1
    WHERE EXISTS (SELECT 1 FROM public.topicos WHERE nome = 'Big O Notation');

    -- Aula 2: Complexidades Comuns
    INSERT INTO public.aulas (titulo, descricao, conteudo, topico_id, nivel_dificuldade, duracao_minutos, ordem)
    SELECT
      'Complexidades Comuns: O(1), O(n), O(n²)',
      'Aprenda as complexidades mais comuns e como identificá-las no código.',
      E'# Complexidades Comuns\n\n## O(1) - Constante\n\nOperações que levam o mesmo tempo independente do tamanho da entrada.\n\n```python\ndef primeiro_elemento(array):\n    return array[0]  # Sempre 1 operação\n```\n\n## O(n) - Linear\n\nTempo de execução cresce proporcionalmente ao tamanho da entrada.\n\n```python\ndef soma_array(array):\n    total = 0\n    for num in array:  # Percorre n elementos\n        total += num\n    return total\n```\n\n## O(n²) - Quadrática\n\nComum em loops aninhados. Dobrar o tamanho da entrada quadruplica o tempo.\n\n```python\ndef pares_duplicados(array):\n    pares = []\n    for i in range(len(array)):      # n iterações\n        for j in range(len(array)):  # n iterações para cada i\n            if i != j and array[i] == array[j]:\n                pares.append((i, j))\n    return pares\n```',
      (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
      'iniciante',
      45,
      2
    WHERE EXISTS (SELECT 1 FROM public.topicos WHERE nome = 'Big O Notation');

    -- Continuar com as outras aulas...
    RAISE NOTICE 'Conteúdo populado com sucesso!';
  END IF;
END $$;

-- ==============================================
-- EXERCÍCIOS: BIG O NOTATION
-- ==============================================

-- Exercício 1
INSERT INTO public.exercicios (aula_id, topico_id, titulo, enunciado, nivel_dificuldade, dica, solucao, ordem)
SELECT
  (SELECT id FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation'),
  (SELECT id FROM public.topicos WHERE nome = 'Big O Notation'),
  'Identificar Complexidade O(1)',
  E'Qual é a complexidade do seguinte código?\n\n```python\ndef primeira_soma(array):\n    if len(array) < 2:\n        return 0\n    return array[0] + array[1]\n```\n\nJustifique sua resposta.',
  'iniciante',
  'Pense em quantas operações são executadas independentemente do tamanho do array.',
  E'**Resposta: O(1)**\n\nO código executa um número constante de operações independentemente do tamanho do array.',
  1
WHERE EXISTS (
  SELECT 1 FROM public.aulas WHERE titulo = 'Introdução ao Big O Notation'
) AND NOT EXISTS (
  SELECT 1 FROM public.exercicios WHERE titulo = 'Identificar Complexidade O(1)'
);

-- Verificação final
SELECT
  (SELECT COUNT(*) FROM public.aulas) as total_aulas,
  (SELECT COUNT(*) FROM public.exercicios) as total_exercicios;
