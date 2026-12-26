-- =============================================
-- Migration: Sistema de Provas/Avaliações
-- Descrição: Sistema completo para criação, agendamento e realização de provas
-- Data: 2025-11-15
-- =============================================

-- =============================================
-- Tabela: provas
-- =============================================
CREATE TABLE IF NOT EXISTS public.provas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  professor_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  aula_id UUID REFERENCES public.aulas(id) ON DELETE SET NULL,
  duracao_minutos INTEGER NOT NULL DEFAULT 60, -- Tempo limite em minutos
  nota_total DECIMAL(5,2) DEFAULT 10.00,
  nota_aprovacao DECIMAL(5,2) DEFAULT 6.00,
  instrucoes TEXT, -- Instruções para os alunos
  material_estudo TEXT, -- Link ou referência para material de estudo
  permitir_revisao BOOLEAN DEFAULT true, -- Permite aluno revisar após finalizar
  embaralhar_questoes BOOLEAN DEFAULT false,
  embaralhar_alternativas BOOLEAN DEFAULT false,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- Tabela: questoes_prova
-- =============================================
CREATE TABLE IF NOT EXISTS public.questoes_prova (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prova_id UUID NOT NULL REFERENCES public.provas(id) ON DELETE CASCADE,
  numero_questao INTEGER NOT NULL, -- Ordem da questão
  enunciado TEXT NOT NULL,
  explicacao TEXT, -- Explicação da resposta correta (mostrada após finalizar)
  pontuacao DECIMAL(5,2) DEFAULT 1.00,
  tipo_questao VARCHAR(50) DEFAULT 'multipla_escolha', -- multipla_escolha, verdadeiro_falso, dissertativa
  obrigatoria BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(prova_id, numero_questao)
);

-- =============================================
-- Tabela: alternativas_questao
-- =============================================
CREATE TABLE IF NOT EXISTS public.alternativas_questao (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  questao_id UUID NOT NULL REFERENCES public.questoes_prova(id) ON DELETE CASCADE,
  letra CHAR(1) NOT NULL, -- A, B, C, D, E
  texto TEXT NOT NULL,
  correta BOOLEAN DEFAULT false,
  ordem INTEGER, -- Ordem original (para embaralhamento)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(questao_id, letra)
);

-- =============================================
-- Tabela: provas_agendadas
-- =============================================
CREATE TABLE IF NOT EXISTS public.provas_agendadas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prova_id UUID NOT NULL REFERENCES public.provas(id) ON DELETE CASCADE,
  aluno_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  data_inicio TIMESTAMP WITH TIME ZONE NOT NULL, -- Quando a prova fica disponível
  data_fim TIMESTAMP WITH TIME ZONE NOT NULL, -- Quando a prova expira
  iniciada_em TIMESTAMP WITH TIME ZONE,
  finalizada_em TIMESTAMP WITH TIME ZONE,
  tempo_gasto_minutos INTEGER,
  status VARCHAR(50) DEFAULT 'pendente', -- pendente, em_andamento, finalizada, expirada
  nota_obtida DECIMAL(5,2),
  percentual_acerto DECIMAL(5,2),
  aprovado BOOLEAN,
  tentativa INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(prova_id, aluno_id, tentativa)
);

-- =============================================
-- Tabela: respostas_aluno
-- =============================================
CREATE TABLE IF NOT EXISTS public.respostas_aluno (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prova_agendada_id UUID NOT NULL REFERENCES public.provas_agendadas(id) ON DELETE CASCADE,
  questao_id UUID NOT NULL REFERENCES public.questoes_prova(id) ON DELETE CASCADE,
  alternativa_id UUID REFERENCES public.alternativas_questao(id) ON DELETE SET NULL,
  resposta_texto TEXT, -- Para questões dissertativas
  correta BOOLEAN,
  pontuacao_obtida DECIMAL(5,2) DEFAULT 0.00,
  respondida_em TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(prova_agendada_id, questao_id)
);

-- =============================================
-- Tabela: estatisticas_questoes
-- =============================================
CREATE TABLE IF NOT EXISTS public.estatisticas_questoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  questao_id UUID NOT NULL REFERENCES public.questoes_prova(id) ON DELETE CASCADE,
  total_respostas INTEGER DEFAULT 0,
  total_corretas INTEGER DEFAULT 0,
  percentual_acerto DECIMAL(5,2) DEFAULT 0.00,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(questao_id)
);

-- =============================================
-- Índices para performance
-- =============================================
CREATE INDEX IF NOT EXISTS idx_provas_professor ON public.provas(professor_id);
CREATE INDEX IF NOT EXISTS idx_provas_aula ON public.provas(aula_id);
CREATE INDEX IF NOT EXISTS idx_provas_ativo ON public.provas(ativo);

CREATE INDEX IF NOT EXISTS idx_questoes_prova ON public.questoes_prova(prova_id);
CREATE INDEX IF NOT EXISTS idx_alternativas_questao ON public.alternativas_questao(questao_id);

CREATE INDEX IF NOT EXISTS idx_provas_agendadas_prova ON public.provas_agendadas(prova_id);
CREATE INDEX IF NOT EXISTS idx_provas_agendadas_aluno ON public.provas_agendadas(aluno_id);
CREATE INDEX IF NOT EXISTS idx_provas_agendadas_status ON public.provas_agendadas(status);
CREATE INDEX IF NOT EXISTS idx_provas_agendadas_data_inicio ON public.provas_agendadas(data_inicio);

CREATE INDEX IF NOT EXISTS idx_respostas_prova_agendada ON public.respostas_aluno(prova_agendada_id);
CREATE INDEX IF NOT EXISTS idx_respostas_questao ON public.respostas_aluno(questao_id);

-- =============================================
-- Triggers
-- =============================================

-- Trigger para atualizar updated_at em provas
CREATE OR REPLACE FUNCTION update_provas_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_provas_updated_at
  BEFORE UPDATE ON public.provas
  FOR EACH ROW
  EXECUTE FUNCTION update_provas_updated_at();

-- Trigger para atualizar updated_at em provas_agendadas
CREATE TRIGGER trigger_provas_agendadas_updated_at
  BEFORE UPDATE ON public.provas_agendadas
  FOR EACH ROW
  EXECUTE FUNCTION update_provas_updated_at();

-- Trigger para calcular tempo gasto quando prova é finalizada
CREATE OR REPLACE FUNCTION calcular_tempo_gasto()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'finalizada' AND OLD.status != 'finalizada' THEN
    NEW.tempo_gasto_minutos = EXTRACT(EPOCH FROM (NEW.finalizada_em - NEW.iniciada_em)) / 60;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_calcular_tempo_gasto
  BEFORE UPDATE ON public.provas_agendadas
  FOR EACH ROW
  EXECUTE FUNCTION calcular_tempo_gasto();

-- Trigger para atualizar estatísticas quando resposta é registrada
CREATE OR REPLACE FUNCTION atualizar_estatisticas_questao()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.estatisticas_questoes (questao_id, total_respostas, total_corretas)
  VALUES (NEW.questao_id, 1, CASE WHEN NEW.correta THEN 1 ELSE 0 END)
  ON CONFLICT (questao_id)
  DO UPDATE SET
    total_respostas = estatisticas_questoes.total_respostas + 1,
    total_corretas = estatisticas_questoes.total_corretas + CASE WHEN NEW.correta THEN 1 ELSE 0 END,
    percentual_acerto = ((estatisticas_questoes.total_corretas + CASE WHEN NEW.correta THEN 1 ELSE 0 END)::DECIMAL /
                         (estatisticas_questoes.total_respostas + 1)::DECIMAL * 100),
    updated_at = CURRENT_TIMESTAMP;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_atualizar_estatisticas
  AFTER INSERT OR UPDATE ON public.respostas_aluno
  FOR EACH ROW
  EXECUTE FUNCTION atualizar_estatisticas_questao();

-- =============================================
-- Funções SQL
-- =============================================

-- Função para iniciar prova
CREATE OR REPLACE FUNCTION iniciar_prova(
  p_prova_agendada_id UUID
)
RETURNS BOOLEAN AS $$
DECLARE
  v_now TIMESTAMP WITH TIME ZONE := CURRENT_TIMESTAMP;
BEGIN
  UPDATE public.provas_agendadas
  SET
    status = 'em_andamento',
    iniciada_em = v_now
  WHERE id = p_prova_agendada_id
    AND status = 'pendente'
    AND v_now >= data_inicio
    AND v_now <= data_fim;

  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para finalizar prova e calcular nota
CREATE OR REPLACE FUNCTION finalizar_prova(
  p_prova_agendada_id UUID
)
RETURNS TABLE(
  nota DECIMAL(5,2),
  percentual DECIMAL(5,2),
  aprovado BOOLEAN
) AS $$
DECLARE
  v_nota_total DECIMAL(5,2);
  v_nota_obtida DECIMAL(5,2);
  v_nota_aprovacao DECIMAL(5,2);
  v_percentual DECIMAL(5,2);
  v_aprovado BOOLEAN;
BEGIN
  -- Calcular pontuação total possível
  SELECT pr.nota_total, pr.nota_aprovacao
  INTO v_nota_total, v_nota_aprovacao
  FROM public.provas_agendadas pa
  JOIN public.provas pr ON pr.id = pa.prova_id
  WHERE pa.id = p_prova_agendada_id;

  -- Calcular pontuação obtida
  SELECT COALESCE(SUM(ra.pontuacao_obtida), 0)
  INTO v_nota_obtida
  FROM public.respostas_aluno ra
  WHERE ra.prova_agendada_id = p_prova_agendada_id;

  -- Normalizar para a nota_total da prova
  v_nota_obtida := (v_nota_obtida / (
    SELECT COALESCE(SUM(q.pontuacao), 1)
    FROM public.questoes_prova q
    JOIN public.provas_agendadas pa ON pa.prova_id = q.prova_id
    WHERE pa.id = p_prova_agendada_id
  )) * v_nota_total;

  -- Calcular percentual
  v_percentual := (v_nota_obtida / v_nota_total) * 100;

  -- Verificar aprovação
  v_aprovado := v_nota_obtida >= v_nota_aprovacao;

  -- Atualizar prova_agendada
  UPDATE public.provas_agendadas
  SET
    status = 'finalizada',
    finalizada_em = CURRENT_TIMESTAMP,
    nota_obtida = v_nota_obtida,
    percentual_acerto = v_percentual,
    aprovado = v_aprovado
  WHERE id = p_prova_agendada_id;

  RETURN QUERY SELECT v_nota_obtida, v_percentual, v_aprovado;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para registrar resposta do aluno
CREATE OR REPLACE FUNCTION registrar_resposta(
  p_prova_agendada_id UUID,
  p_questao_id UUID,
  p_alternativa_id UUID
)
RETURNS BOOLEAN AS $$
DECLARE
  v_correta BOOLEAN;
  v_pontuacao DECIMAL(5,2);
BEGIN
  -- Verificar se alternativa está correta
  SELECT a.correta, q.pontuacao
  INTO v_correta, v_pontuacao
  FROM public.alternativas_questao a
  JOIN public.questoes_prova q ON q.id = a.questao_id
  WHERE a.id = p_alternativa_id;

  -- Inserir ou atualizar resposta
  INSERT INTO public.respostas_aluno (
    prova_agendada_id,
    questao_id,
    alternativa_id,
    correta,
    pontuacao_obtida
  ) VALUES (
    p_prova_agendada_id,
    p_questao_id,
    p_alternativa_id,
    v_correta,
    CASE WHEN v_correta THEN v_pontuacao ELSE 0 END
  )
  ON CONFLICT (prova_agendada_id, questao_id)
  DO UPDATE SET
    alternativa_id = p_alternativa_id,
    correta = v_correta,
    pontuacao_obtida = CASE WHEN v_correta THEN v_pontuacao ELSE 0 END,
    respondida_em = CURRENT_TIMESTAMP;

  RETURN v_correta;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para agendar prova para todos os alunos
CREATE OR REPLACE FUNCTION agendar_prova_para_todos(
  p_prova_id UUID,
  p_data_inicio TIMESTAMP WITH TIME ZONE,
  p_data_fim TIMESTAMP WITH TIME ZONE
)
RETURNS INTEGER AS $$
DECLARE
  v_count INTEGER := 0;
BEGIN
  INSERT INTO public.provas_agendadas (prova_id, aluno_id, data_inicio, data_fim)
  SELECT
    p_prova_id,
    profiles.id,
    p_data_inicio,
    p_data_fim
  FROM public.profiles
  WHERE profiles.role = 'aluno'
  ON CONFLICT (prova_id, aluno_id, tentativa) DO NOTHING;

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================
-- RLS Policies
-- =============================================

-- Habilitar RLS
ALTER TABLE public.provas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questoes_prova ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alternativas_questao ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provas_agendadas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.respostas_aluno ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.estatisticas_questoes ENABLE ROW LEVEL SECURITY;

-- Policies para provas
CREATE POLICY "Professores podem ver suas provas"
  ON public.provas FOR SELECT
  USING (
    professor_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
    )
  );

CREATE POLICY "Professores podem criar provas"
  ON public.provas FOR INSERT
  WITH CHECK (
    professor_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
    )
  );

CREATE POLICY "Professores podem atualizar suas provas"
  ON public.provas FOR UPDATE
  USING (professor_id = auth.uid());

CREATE POLICY "Professores podem deletar suas provas"
  ON public.provas FOR DELETE
  USING (professor_id = auth.uid());

-- Policies para questões
CREATE POLICY "Professores podem ver questões de suas provas"
  ON public.questoes_prova FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = questoes_prova.prova_id
      AND (provas.professor_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
      ))
    )
  );

CREATE POLICY "Professores podem criar questões"
  ON public.questoes_prova FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND provas.professor_id = auth.uid()
    )
  );

CREATE POLICY "Professores podem atualizar questões"
  ON public.questoes_prova FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND provas.professor_id = auth.uid()
    )
  );

CREATE POLICY "Professores podem deletar questões"
  ON public.questoes_prova FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND provas.professor_id = auth.uid()
    )
  );

-- Alunos podem ver questões de provas agendadas para eles
CREATE POLICY "Alunos podem ver questões de suas provas"
  ON public.questoes_prova FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.provas_agendadas pa
      WHERE pa.prova_id = questoes_prova.prova_id
      AND pa.aluno_id = auth.uid()
      AND pa.status IN ('pendente', 'em_andamento', 'finalizada')
    )
  );

-- Policies para alternativas (similar às questões)
CREATE POLICY "Professores podem ver alternativas"
  ON public.alternativas_questao FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas p ON p.id = q.prova_id
      WHERE q.id = alternativas_questao.questao_id
      AND (p.professor_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
      ))
    )
  );

CREATE POLICY "Professores podem criar alternativas"
  ON public.alternativas_questao FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas p ON p.id = q.prova_id
      WHERE q.id = questao_id
      AND p.professor_id = auth.uid()
    )
  );

CREATE POLICY "Professores podem atualizar alternativas"
  ON public.alternativas_questao FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas p ON p.id = q.prova_id
      WHERE q.id = questao_id
      AND p.professor_id = auth.uid()
    )
  );

CREATE POLICY "Professores podem deletar alternativas"
  ON public.alternativas_questao FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas p ON p.id = q.prova_id
      WHERE q.id = questao_id
      AND p.professor_id = auth.uid()
    )
  );

-- Alunos podem ver alternativas de suas provas
CREATE POLICY "Alunos podem ver alternativas de suas provas"
  ON public.alternativas_questao FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas_agendadas pa ON pa.prova_id = q.prova_id
      WHERE q.id = alternativas_questao.questao_id
      AND pa.aluno_id = auth.uid()
      AND pa.status IN ('pendente', 'em_andamento', 'finalizada')
    )
  );

-- Policies para provas_agendadas
CREATE POLICY "Professores podem ver provas agendadas"
  ON public.provas_agendadas FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND (provas.professor_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
      ))
    )
  );

CREATE POLICY "Professores podem criar agendamentos"
  ON public.provas_agendadas FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND provas.professor_id = auth.uid()
    )
  );

CREATE POLICY "Professores podem atualizar agendamentos"
  ON public.provas_agendadas FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.provas
      WHERE provas.id = prova_id
      AND provas.professor_id = auth.uid()
    )
  );

CREATE POLICY "Alunos podem ver suas provas agendadas"
  ON public.provas_agendadas FOR SELECT
  USING (aluno_id = auth.uid());

CREATE POLICY "Alunos podem atualizar suas provas agendadas"
  ON public.provas_agendadas FOR UPDATE
  USING (aluno_id = auth.uid());

-- Policies para respostas
CREATE POLICY "Professores podem ver respostas"
  ON public.respostas_aluno FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.provas_agendadas pa
      JOIN public.provas p ON p.id = pa.prova_id
      WHERE pa.id = respostas_aluno.prova_agendada_id
      AND (p.professor_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
      ))
    )
  );

CREATE POLICY "Alunos podem ver suas respostas"
  ON public.respostas_aluno FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.provas_agendadas
      WHERE provas_agendadas.id = prova_agendada_id
      AND provas_agendadas.aluno_id = auth.uid()
    )
  );

CREATE POLICY "Alunos podem inserir respostas"
  ON public.respostas_aluno FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.provas_agendadas
      WHERE provas_agendadas.id = prova_agendada_id
      AND provas_agendadas.aluno_id = auth.uid()
      AND provas_agendadas.status = 'em_andamento'
    )
  );

CREATE POLICY "Alunos podem atualizar suas respostas"
  ON public.respostas_aluno FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.provas_agendadas
      WHERE provas_agendadas.id = prova_agendada_id
      AND provas_agendadas.aluno_id = auth.uid()
      AND provas_agendadas.status = 'em_andamento'
    )
  );

-- Policies para estatísticas
CREATE POLICY "Professores podem ver estatísticas"
  ON public.estatisticas_questoes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.questoes_prova q
      JOIN public.provas p ON p.id = q.prova_id
      WHERE q.id = estatisticas_questoes.questao_id
      AND (p.professor_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'professor'
      ))
    )
  );

-- =============================================
-- Dados de Exemplo
-- =============================================

-- Inserir prova de exemplo (substitua o professor_id por um ID real)
-- Você pode rodar esta parte após ter professores cadastrados

-- Exemplo de prova sobre Algoritmos de Ordenação
DO $$
DECLARE
  v_prova_id UUID;
  v_questao1_id UUID;
  v_questao2_id UUID;
  v_questao3_id UUID;
  v_professor_id UUID;
BEGIN
  -- Buscar primeiro professor para exemplo
  SELECT id INTO v_professor_id FROM public.profiles WHERE role = 'professor' LIMIT 1;

  IF v_professor_id IS NOT NULL THEN
    -- Criar prova
    INSERT INTO public.provas (
      titulo,
      descricao,
      professor_id,
      duracao_minutos,
      nota_total,
      nota_aprovacao,
      instrucoes,
      material_estudo,
      embaralhar_questoes,
      embaralhar_alternativas
    ) VALUES (
      'Avaliação - Algoritmos de Ordenação',
      'Prova sobre conceitos fundamentais de algoritmos de ordenação: QuickSort, MergeSort, BubbleSort e suas complexidades.',
      v_professor_id,
      45,
      10.00,
      6.00,
      'Leia atentamente cada questão. Você tem 45 minutos para completar a prova. Não é permitido consulta a materiais externos. Boa sorte!',
      'Capítulos 5 e 6 do material didático - Estruturas de Dados',
      true,
      true
    ) RETURNING id INTO v_prova_id;

    -- Questão 1
    INSERT INTO public.questoes_prova (
      prova_id,
      numero_questao,
      enunciado,
      explicacao,
      pontuacao,
      tipo_questao
    ) VALUES (
      v_prova_id,
      1,
      'Qual é a complexidade de tempo no pior caso do algoritmo QuickSort?',
      'No pior caso, quando o pivô escolhido é sempre o maior ou menor elemento, o QuickSort tem complexidade O(n²). Isso acontece quando a lista já está ordenada e escolhemos sempre o primeiro ou último elemento como pivô.',
      3.00,
      'multipla_escolha'
    ) RETURNING id INTO v_questao1_id;

    -- Alternativas questão 1
    INSERT INTO public.alternativas_questao (questao_id, letra, texto, correta, ordem) VALUES
      (v_questao1_id, 'A', 'O(n)', false, 1),
      (v_questao1_id, 'B', 'O(n log n)', false, 2),
      (v_questao1_id, 'C', 'O(n²)', true, 3),
      (v_questao1_id, 'D', 'O(2ⁿ)', false, 4);

    -- Questão 2
    INSERT INTO public.questoes_prova (
      prova_id,
      numero_questao,
      enunciado,
      explicacao,
      pontuacao,
      tipo_questao
    ) VALUES (
      v_prova_id,
      2,
      'O algoritmo MergeSort é um exemplo de qual técnica de projeto de algoritmos?',
      'MergeSort utiliza a técnica de Divisão e Conquista (Divide and Conquer), dividindo o problema em subproblemas menores, resolvendo-os recursivamente e depois combinando as soluções.',
      3.00,
      'multipla_escolha'
    ) RETURNING id INTO v_questao2_id;

    -- Alternativas questão 2
    INSERT INTO public.alternativas_questao (questao_id, letra, texto, correta, ordem) VALUES
      (v_questao2_id, 'A', 'Programação Dinâmica', false, 1),
      (v_questao2_id, 'B', 'Divisão e Conquista', true, 2),
      (v_questao2_id, 'C', 'Algoritmo Guloso', false, 3),
      (v_questao2_id, 'D', 'Backtracking', false, 4);

    -- Questão 3
    INSERT INTO public.questoes_prova (
      prova_id,
      numero_questao,
      enunciado,
      explicacao,
      pontuacao,
      tipo_questao
    ) VALUES (
      v_prova_id,
      3,
      'Qual algoritmo de ordenação é considerado estável e tem complexidade O(n²) no pior caso?',
      'BubbleSort é um algoritmo estável (mantém a ordem relativa de elementos iguais) e tem complexidade O(n²) no pior caso. Insertion Sort também se encaixa nessa descrição.',
      4.00,
      'multipla_escolha'
    ) RETURNING id INTO v_questao3_id;

    -- Alternativas questão 3
    INSERT INTO public.alternativas_questao (questao_id, letra, texto, correta, ordem) VALUES
      (v_questao3_id, 'A', 'QuickSort', false, 1),
      (v_questao3_id, 'B', 'HeapSort', false, 2),
      (v_questao3_id, 'C', 'BubbleSort', true, 3),
      (v_questao3_id, 'D', 'Selection Sort (não é estável)', false, 4);

    RAISE NOTICE 'Prova de exemplo criada com sucesso! ID: %', v_prova_id;
  ELSE
    RAISE NOTICE 'Nenhum professor encontrado. Cadastre um professor primeiro.';
  END IF;
END $$;

-- =============================================
-- Comentários
-- =============================================

COMMENT ON TABLE public.provas IS 'Armazena as provas/avaliações criadas pelos professores';
COMMENT ON TABLE public.questoes_prova IS 'Questões de cada prova';
COMMENT ON TABLE public.alternativas_questao IS 'Alternativas de múltipla escolha para cada questão';
COMMENT ON TABLE public.provas_agendadas IS 'Agendamento de provas para alunos específicos';
COMMENT ON TABLE public.respostas_aluno IS 'Respostas dos alunos às questões';
COMMENT ON TABLE public.estatisticas_questoes IS 'Estatísticas de acerto por questão';
