-- Criar enum para tipo de usuário
CREATE TYPE public.user_role AS ENUM ('aluno', 'admin');

-- Criar enum para nível de dificuldade
CREATE TYPE public.difficulty_level AS ENUM ('iniciante', 'intermediario', 'avancado');

-- Criar enum para status de matrícula
CREATE TYPE public.enrollment_status AS ENUM ('matriculado', 'em_andamento', 'concluido', 'cancelado');

-- Tabela de perfis de usuário
CREATE TABLE public.profiles (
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

-- Tabela de tópicos (Big O, Ordenação, Grafos, etc.)
CREATE TABLE public.topicos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL UNIQUE,
  descricao TEXT NOT NULL,
  ordem INT NOT NULL,
  icone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de aulas
CREATE TABLE public.aulas (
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

-- Tabela de exercícios
CREATE TABLE public.exercicios (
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

-- Tabela de matrículas
CREATE TABLE public.matriculas (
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

-- Tabela de avaliações de aulas
CREATE TABLE public.avaliacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  aula_id UUID REFERENCES public.aulas(id) ON DELETE CASCADE,
  nota INT NOT NULL CHECK (nota >= 1 AND nota <= 5),
  comentario TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(aluno_id, aula_id)
);

-- Tabela de resoluções de exercícios
CREATE TABLE public.resolucoes_exercicios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aluno_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  exercicio_id UUID REFERENCES public.exercicios(id) ON DELETE CASCADE,
  resposta TEXT NOT NULL,
  correta BOOLEAN,
  nota DECIMAL(5,2),
  feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para melhorar performance nas consultas relacionadas ao Stripe
CREATE INDEX idx_profiles_professor_id ON public.profiles(professor_id);
CREATE INDEX idx_profiles_has_paid ON public.profiles(has_paid) WHERE role = 'admin';

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topicos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aulas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercicios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matriculas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.avaliacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resolucoes_exercicios ENABLE ROW LEVEL SECURITY;

-- Policies para profiles
CREATE POLICY "Usuários podem ver seu próprio perfil"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins podem ver todos os perfis"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para tópicos (todos podem ver)
CREATE POLICY "Todos podem ver tópicos"
  ON public.topicos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Apenas admins podem gerenciar tópicos"
  ON public.topicos FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para aulas (todos podem ver aulas ativas)
CREATE POLICY "Todos podem ver aulas ativas"
  ON public.aulas FOR SELECT
  TO authenticated
  USING (ativa = true);

CREATE POLICY "Admins podem ver todas as aulas"
  ON public.aulas FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Apenas admins podem gerenciar aulas"
  ON public.aulas FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para exercícios
CREATE POLICY "Todos podem ver exercícios"
  ON public.exercicios FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Apenas admins podem gerenciar exercícios"
  ON public.exercicios FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para matrículas
CREATE POLICY "Alunos podem ver suas próprias matrículas"
  ON public.matriculas FOR SELECT
  USING (aluno_id = auth.uid());

CREATE POLICY "Alunos podem criar suas próprias matrículas"
  ON public.matriculas FOR INSERT
  WITH CHECK (aluno_id = auth.uid());

CREATE POLICY "Alunos podem atualizar suas próprias matrículas"
  ON public.matriculas FOR UPDATE
  USING (aluno_id = auth.uid());

CREATE POLICY "Admins podem ver todas as matrículas"
  ON public.matriculas FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para avaliações
CREATE POLICY "Alunos podem ver suas próprias avaliações"
  ON public.avaliacoes FOR SELECT
  USING (aluno_id = auth.uid());

CREATE POLICY "Alunos podem criar avaliações em aulas matriculadas"
  ON public.avaliacoes FOR INSERT
  WITH CHECK (
    aluno_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.matriculas
      WHERE aluno_id = auth.uid() AND aula_id = avaliacoes.aula_id
    )
  );

CREATE POLICY "Alunos podem atualizar suas próprias avaliações"
  ON public.avaliacoes FOR UPDATE
  USING (aluno_id = auth.uid());

CREATE POLICY "Admins podem ver todas as avaliações"
  ON public.avaliacoes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies para resoluções de exercícios
CREATE POLICY "Alunos podem ver suas próprias resoluções"
  ON public.resolucoes_exercicios FOR SELECT
  USING (aluno_id = auth.uid());

CREATE POLICY "Alunos podem criar suas próprias resoluções"
  ON public.resolucoes_exercicios FOR INSERT
  WITH CHECK (aluno_id = auth.uid());

CREATE POLICY "Admins podem ver todas as resoluções"
  ON public.resolucoes_exercicios FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins podem atualizar resoluções (corrigir)"
  ON public.resolucoes_exercicios FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Função para criar perfil automaticamente após signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, nome_completo, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome_completo', 'Usuário'),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'aluno')
  );
  RETURN NEW;
END;
$$;

-- Trigger para criar perfil após signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Triggers para atualizar updated_at
CREATE TRIGGER set_updated_at_profiles
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_topicos
  BEFORE UPDATE ON public.topicos
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_aulas
  BEFORE UPDATE ON public.aulas
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_exercicios
  BEFORE UPDATE ON public.exercicios
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_matriculas
  BEFORE UPDATE ON public.matriculas
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_avaliacoes
  BEFORE UPDATE ON public.avaliacoes
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_resolucoes
  BEFORE UPDATE ON public.resolucoes_exercicios
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Inserir tópicos iniciais de algoritmos
INSERT INTO public.topicos (nome, descricao, ordem, icone) VALUES
  ('Big O Notation', 'Análise de complexidade de algoritmos: melhor caso, pior caso e caso médio. Entenda O(1), O(n), O(n²), O(log n) e muito mais.', 1, 'Activity'),
  ('Algoritmos de Ordenação', 'Bubble Sort, Merge Sort, Quick Sort, Heap Sort e outros algoritmos fundamentais de ordenação.', 2, 'ArrowUpDown'),
  ('Algoritmos de Busca', 'Busca Linear, Busca Binária e técnicas de busca eficiente em estruturas de dados.', 3, 'Search'),
  ('Estruturas de Dados', 'Arrays, Listas Ligadas, Pilhas, Filas, Árvores e Grafos.', 4, 'Database'),
  ('Recursão e Divisão e Conquista', 'Técnicas recursivas e estratégias de divisão e conquista para resolver problemas complexos.', 5, 'GitBranch'),
  ('Programação Dinâmica', 'Otimização de soluções através de memoização e tabulação.', 6, 'Zap'),
  ('Algoritmos em Grafos', 'DFS, BFS, Dijkstra, Kruskal, Prim e outros algoritmos essenciais em grafos.', 7, 'Network'),
  ('Algoritmos Gulosos', 'Estratégias gulosas para problemas de otimização.', 8, 'Target'),
  ('Complexidade Computacional', 'Problemas NP-completos, NP-difíceis e teoria da complexidade.', 9, 'Brain')