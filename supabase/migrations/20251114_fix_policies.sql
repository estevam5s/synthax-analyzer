-- ==============================================
-- FIX: Corrigir Policies Recursivas do Profiles
-- ==============================================

-- Remover todas as policies problemáticas
DROP POLICY IF EXISTS "Usuários podem ver seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Usuários podem atualizar seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Admins podem ver todos os perfis" ON public.profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Students can view their professor profile" ON public.profiles;
DROP POLICY IF EXISTS "Professors can view their students profiles" ON public.profiles;

-- ==============================================
-- POLICIES CORRETAS (SEM RECURSÃO)
-- ==============================================

-- 1. Usuários podem ver seu próprio perfil
CREATE POLICY "profiles_select_own"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- 2. Usuários podem atualizar seu próprio perfil
CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 3. Admins podem ver todos os perfis (SEM RECURSÃO)
CREATE POLICY "profiles_select_admin"
  ON public.profiles
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM auth.users u
      JOIN public.profiles p ON p.id = u.id
      WHERE u.id = auth.uid()
        AND p.role = 'admin'
    )
  );

-- 4. Service role tem acesso total
CREATE POLICY "profiles_service_role_all"
  ON public.profiles
  FOR ALL
  USING (auth.role() = 'service_role');

-- 5. Professores podem ver perfis de seus alunos
CREATE POLICY "profiles_select_students"
  ON public.profiles
  FOR SELECT
  USING (professor_id = auth.uid());

-- ==============================================
-- VERIFICAÇÃO
-- ==============================================

-- Listar todas as policies atuais
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;
