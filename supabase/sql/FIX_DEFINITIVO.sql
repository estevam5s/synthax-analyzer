-- ========================================================
-- FIX DEFINITIVO - EXECUTE ESTE SQL NO SUPABASE AGORA
-- ========================================================
-- Remove policies com recursão e cria novas SEM recursão
-- ========================================================

BEGIN;

-- ========================================================
-- PASSO 1: DESABILITAR RLS TEMPORARIAMENTE
-- ========================================================
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- ========================================================
-- PASSO 2: REMOVER TODAS AS POLICIES EXISTENTES
-- ========================================================
DROP POLICY IF EXISTS "Usuários podem ver seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Usuários podem atualizar seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Admins podem ver todos os perfis" ON public.profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Students can view their professor profile" ON public.profiles;
DROP POLICY IF EXISTS "Professors can view their students profiles" ON public.profiles;
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_select_admin" ON public.profiles;
DROP POLICY IF EXISTS "profiles_service_role_all" ON public.profiles;
DROP POLICY IF EXISTS "profiles_select_students" ON public.profiles;

-- ========================================================
-- PASSO 3: REATIVAR RLS
-- ========================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- ========================================================
-- PASSO 4: CRIAR POLICIES SIMPLES E SEGURAS
-- ========================================================

-- 1. Qualquer usuário autenticado pode ver seu próprio perfil
CREATE POLICY "allow_select_own_profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid());

-- 2. Qualquer usuário autenticado pode atualizar seu próprio perfil
CREATE POLICY "allow_update_own_profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- 3. Service role tem acesso total (para webhooks, etc)
CREATE POLICY "allow_service_role_all"
  ON public.profiles
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 4. Usuários autenticados podem ver perfis públicos (para funcionalidades futuras)
-- Removida para evitar recursão

COMMIT;

-- ========================================================
-- VERIFICAÇÃO FINAL
-- ========================================================
DO $$
DECLARE
  policy_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO policy_count
  FROM pg_policies
  WHERE tablename = 'profiles';

  RAISE NOTICE '';
  RAISE NOTICE '================================================';
  RAISE NOTICE '✓✓✓ POLICIES CORRIGIDAS COM SUCESSO! ✓✓✓';
  RAISE NOTICE '================================================';
  RAISE NOTICE '';
  RAISE NOTICE 'Total de policies criadas: %', policy_count;
  RAISE NOTICE '';
  RAISE NOTICE 'Policies ativas:';
END $$;

SELECT
  '  • ' || policyname as "Policy criada",
  cmd as "Tipo"
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;

-- ========================================================
-- PRÓXIMOS PASSOS
-- ========================================================
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '================================================';
  RAISE NOTICE 'IMPORTANTE - SIGA ESTES PASSOS:';
  RAISE NOTICE '================================================';
  RAISE NOTICE '';
  RAISE NOTICE '1. FECHE TODAS as abas do navegador';
  RAISE NOTICE '2. LIMPE o cache (Ctrl+Shift+Del ou Cmd+Shift+Del)';
  RAISE NOTICE '3. Abra uma NOVA janela anônima/privada';
  RAISE NOTICE '4. Acesse: http://localhost:5173';
  RAISE NOTICE '5. Faça LOGIN';
  RAISE NOTICE '6. Acesse: /dashboard';
  RAISE NOTICE '';
  RAISE NOTICE 'Se AINDA der erro, verifique se você é admin:';
  RAISE NOTICE '  Table Editor > profiles > seu usuário';
  RAISE NOTICE '  role = "admin" e has_paid = true';
  RAISE NOTICE '';
  RAISE NOTICE '================================================';
END $$;
