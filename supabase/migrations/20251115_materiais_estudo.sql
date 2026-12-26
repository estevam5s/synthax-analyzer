-- =============================================
-- Migration: Materiais de Estudo
-- Descrição: Criar tabela para armazenar materiais de estudo em PDF
-- Data: 2025-11-15
-- =============================================

-- Criar tabela de materiais de estudo
CREATE TABLE IF NOT EXISTS public.materiais_estudo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  arquivo_url TEXT NOT NULL,
  arquivo_nome VARCHAR(255) NOT NULL,
  arquivo_tamanho BIGINT, -- tamanho em bytes
  professor_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  aula_id UUID REFERENCES public.aulas(id) ON DELETE SET NULL,
  tags TEXT[], -- Array de tags para categorização
  categoria VARCHAR(100), -- categoria do material (ex: "Algoritmos", "Estruturas de Dados")
  nivel_dificuldade VARCHAR(50) DEFAULT 'intermediario',
  ativo BOOLEAN DEFAULT true,
  visualizacoes INTEGER DEFAULT 0,
  downloads INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Criar índices para performance
CREATE INDEX IF NOT EXISTS idx_materiais_professor_id ON public.materiais_estudo(professor_id);
CREATE INDEX IF NOT EXISTS idx_materiais_aula_id ON public.materiais_estudo(aula_id);
CREATE INDEX IF NOT EXISTS idx_materiais_categoria ON public.materiais_estudo(categoria);
CREATE INDEX IF NOT EXISTS idx_materiais_ativo ON public.materiais_estudo(ativo);
CREATE INDEX IF NOT EXISTS idx_materiais_created_at ON public.materiais_estudo(created_at DESC);

-- Criar tabela de visualizações de materiais (para tracking)
CREATE TABLE IF NOT EXISTS public.materiais_visualizacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material_id UUID NOT NULL REFERENCES public.materiais_estudo(id) ON DELETE CASCADE,
  aluno_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  visualizado_em TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(material_id, aluno_id)
);

CREATE INDEX IF NOT EXISTS idx_materiais_visualizacoes_material ON public.materiais_visualizacoes(material_id);
CREATE INDEX IF NOT EXISTS idx_materiais_visualizacoes_aluno ON public.materiais_visualizacoes(aluno_id);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_materiais_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_materiais_updated_at
  BEFORE UPDATE ON public.materiais_estudo
  FOR EACH ROW
  EXECUTE FUNCTION update_materiais_updated_at();

-- =============================================
-- RLS (Row Level Security) Policies
-- =============================================

-- Habilitar RLS
ALTER TABLE public.materiais_estudo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materiais_visualizacoes ENABLE ROW LEVEL SECURITY;

-- Policies para materiais_estudo

-- Professores podem ver todos os materiais
CREATE POLICY "Professores podem ver todos os materiais"
  ON public.materiais_estudo
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Professores podem inserir seus próprios materiais
CREATE POLICY "Professores podem inserir materiais"
  ON public.materiais_estudo
  FOR INSERT
  WITH CHECK (
    auth.uid() = professor_id
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Professores podem atualizar seus próprios materiais
CREATE POLICY "Professores podem atualizar seus materiais"
  ON public.materiais_estudo
  FOR UPDATE
  USING (
    auth.uid() = professor_id
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Professores podem deletar seus próprios materiais
CREATE POLICY "Professores podem deletar seus materiais"
  ON public.materiais_estudo
  FOR DELETE
  USING (
    auth.uid() = professor_id
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Alunos podem ver materiais ativos
CREATE POLICY "Alunos podem ver materiais ativos"
  ON public.materiais_estudo
  FOR SELECT
  USING (
    ativo = true
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'aluno'
    )
  );

-- Policies para materiais_visualizacoes

-- Alunos podem inserir suas próprias visualizações
CREATE POLICY "Alunos podem registrar visualizações"
  ON public.materiais_visualizacoes
  FOR INSERT
  WITH CHECK (auth.uid() = aluno_id);

-- Alunos podem ver suas próprias visualizações
CREATE POLICY "Alunos podem ver suas visualizações"
  ON public.materiais_visualizacoes
  FOR SELECT
  USING (auth.uid() = aluno_id);

-- Professores podem ver todas as visualizações
CREATE POLICY "Professores podem ver todas visualizações"
  ON public.materiais_visualizacoes
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- =============================================
-- Storage Bucket para PDFs
-- =============================================

-- Criar bucket para materiais de estudo (se não existir)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'materiais-estudo',
  'materiais-estudo',
  false,
  10485760, -- 10MB em bytes
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['application/pdf'];

-- Remover policies antigas se existirem
DROP POLICY IF EXISTS "Professores podem fazer upload de materiais" ON storage.objects;
DROP POLICY IF EXISTS "Professores podem deletar seus arquivos" ON storage.objects;
DROP POLICY IF EXISTS "Usuários autenticados podem baixar materiais" ON storage.objects;

-- Policies para o storage bucket

-- Professores podem fazer upload (policy simplificada)
CREATE POLICY "Professores podem fazer upload de materiais"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'materiais-estudo'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Professores podem atualizar seus próprios arquivos
CREATE POLICY "Professores podem atualizar seus arquivos"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'materiais-estudo'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Professores podem deletar arquivos
CREATE POLICY "Professores podem deletar seus arquivos"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'materiais-estudo'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- Todos usuários autenticados podem visualizar/baixar materiais
CREATE POLICY "Usuários autenticados podem baixar materiais"
  ON storage.objects
  FOR SELECT
  USING (
    bucket_id = 'materiais-estudo'
    AND auth.role() = 'authenticated'
  );

-- =============================================
-- Função para incrementar visualizações
-- =============================================

CREATE OR REPLACE FUNCTION incrementar_visualizacao_material(
  p_material_id UUID,
  p_aluno_id UUID
)
RETURNS VOID AS $$
BEGIN
  -- Inserir ou atualizar visualização
  INSERT INTO public.materiais_visualizacoes (material_id, aluno_id)
  VALUES (p_material_id, p_aluno_id)
  ON CONFLICT (material_id, aluno_id)
  DO UPDATE SET visualizado_em = CURRENT_TIMESTAMP;

  -- Incrementar contador
  UPDATE public.materiais_estudo
  SET visualizacoes = visualizacoes + 1
  WHERE id = p_material_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================
-- Função para incrementar downloads
-- =============================================

CREATE OR REPLACE FUNCTION incrementar_download_material(
  p_material_id UUID
)
RETURNS VOID AS $$
BEGIN
  UPDATE public.materiais_estudo
  SET downloads = downloads + 1
  WHERE id = p_material_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =============================================
-- Inserir materiais de exemplo (opcional)
-- =============================================

-- Você pode adicionar materiais de exemplo aqui
-- INSERT INTO public.materiais_estudo (titulo, descricao, arquivo_url, arquivo_nome, professor_id, categoria, tags)
-- VALUES (...);

-- =============================================
-- Comentários
-- =============================================

COMMENT ON TABLE public.materiais_estudo IS 'Armazena materiais de estudo (PDFs) disponibilizados pelos professores';
COMMENT ON COLUMN public.materiais_estudo.tags IS 'Array de tags para categorização e busca';
COMMENT ON COLUMN public.materiais_estudo.visualizacoes IS 'Contador de visualizações do material';
COMMENT ON COLUMN public.materiais_estudo.downloads IS 'Contador de downloads do material';
COMMENT ON TABLE public.materiais_visualizacoes IS 'Registra quando cada aluno visualiza um material';
