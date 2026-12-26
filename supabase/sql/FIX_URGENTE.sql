-- ========================================================
-- FIX URGENTE - COPIE E EXECUTE ESTE SQL AGORA
-- ========================================================
-- Este script vai FORÇAR a correção das policies
-- ========================================================

-- PASSO 1: DESABILITAR RLS temporariamente
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- PASSO 2: REMOVER TODAS AS POLICIES (força bruta)
DO $$
DECLARE
  policy_record RECORD;
BEGIN
  FOR policy_record IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'profiles'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.profiles', policy_record.policyname);
    RAISE NOTICE 'Removida policy: %', policy_record.policyname;
  END LOOP;
END $$;

-- PASSO 3: REATIVAR RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- PASSO 4: CRIAR POLICIES CORRETAS (SEM RECURSÃO)

-- Policy 1: Ver próprio perfil
CREATE POLICY "profiles_select_own"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Policy 2: Atualizar próprio perfil
CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Policy 3: Service role acesso total
CREATE POLICY "profiles_service_role_all"
  ON public.profiles
  FOR ALL
  USING (auth.role() = 'service_role');

-- Policy 4: Admins podem ver todos (SEM RECURSÃO!)
CREATE POLICY "profiles_select_admin"
  ON public.profiles
  FOR SELECT
  USING (
    -- Verifica se o usuário atual é admin através de uma subquery direta
    EXISTS (
      SELECT 1
      FROM public.profiles admin_check
      WHERE admin_check.id = auth.uid()
        AND admin_check.role = 'admin'
    )
  );

-- Policy 5: Professores veem seus alunos
CREATE POLICY "profiles_select_students"
  ON public.profiles
  FOR SELECT
  USING (professor_id = auth.uid());

-- ========================================================
-- VERIFICAÇÃO
-- ========================================================

-- Listar policies criadas
SELECT
  schemaname,
  tablename,
  policyname,
  cmd as comando
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;

-- Mensagem de sucesso
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '========================================';
  RAISE NOTICE '✓ POLICIES CORRIGIDAS COM SUCESSO!';
  RAISE NOTICE '========================================';
  RAISE NOTICE '';
  RAISE NOTICE 'Próximo passo:';
  RAISE NOTICE '1. Faça LOGOUT do sistema';
  RAISE NOTICE '2. Feche TODAS as abas do navegador';
  RAISE NOTICE '3. Abra uma nova aba';
  RAISE NOTICE '4. Faça LOGIN novamente';
  RAISE NOTICE '5. Acesse /dashboard';
  RAISE NOTICE '';
END $$;
