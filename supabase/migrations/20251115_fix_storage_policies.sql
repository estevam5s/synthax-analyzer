-- =============================================
-- FIX: Corrigir Policies do Storage para Materiais
-- Execute este script se você já executou a migration principal
-- mas está tendo problemas com upload de arquivos
-- =============================================

-- Garantir que o bucket existe e está configurado corretamente
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'materiais-estudo',
  'materiais-estudo',
  false,
  10485760, -- 10MB em bytes
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['application/pdf'];

-- Remover todas as policies antigas do bucket materiais-estudo
DROP POLICY IF EXISTS "Professores podem fazer upload de materiais" ON storage.objects;
DROP POLICY IF EXISTS "Professores podem atualizar seus arquivos" ON storage.objects;
DROP POLICY IF EXISTS "Professores podem deletar seus arquivos" ON storage.objects;
DROP POLICY IF EXISTS "Usuários autenticados podem baixar materiais" ON storage.objects;

-- Recriar policies com permissões corretas

-- 1. Professores podem fazer upload
CREATE POLICY "Professores podem fazer upload de materiais"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'materiais-estudo'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- 2. Professores podem atualizar arquivos
CREATE POLICY "Professores podem atualizar seus arquivos"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'materiais-estudo'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- 3. Professores podem deletar arquivos
CREATE POLICY "Professores podem deletar seus arquivos"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'materiais-estudo'
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'professor'
    )
  );

-- 4. Todos usuários autenticados podem visualizar/baixar
CREATE POLICY "Usuários autenticados podem baixar materiais"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'materiais-estudo'
  );

-- Verificar se as policies foram criadas
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'objects'
AND policyname LIKE '%materiais%'
ORDER BY policyname;

-- Verificar se o bucket foi criado
SELECT
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
FROM storage.buckets
WHERE id = 'materiais-estudo';
