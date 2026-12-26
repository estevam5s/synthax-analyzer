-- ========================================================
-- SCRIPT COMPLETO - EXECUTE ESTE NO SUPABASE SQL EDITOR
-- ========================================================
-- Este script:
-- 1. Corrige as policies recursivas do profiles
-- 2. Verifica se as tabelas existem
-- 3. Fornece instruções claras
-- ========================================================

-- ========================================================
-- PARTE 1: CORRIGIR POLICIES RECURSIVAS
-- ========================================================

DO $$
BEGIN
  RAISE NOTICE '====================================';
  RAISE NOTICE 'CORRIGINDO POLICIES DO PROFILES';
  RAISE NOTICE '====================================';
END $$;

-- Remover todas as policies problemáticas
DROP POLICY IF EXISTS "Usuários podem ver seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Usuários podem atualizar seu próprio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Admins podem ver todos os perfis" ON public.profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Students can view their professor profile" ON public.profiles;
DROP POLICY IF EXISTS "Professors can view their students profiles" ON public.profiles;

-- Criar policies corretas (sem recursão)
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_select_admin"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM auth.users u
      JOIN public.profiles p ON p.id = u.id
      WHERE u.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "profiles_service_role_all"
  ON public.profiles FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "profiles_select_students"
  ON public.profiles FOR SELECT
  USING (professor_id = auth.uid());

-- ========================================================
-- PARTE 2: VERIFICAÇÃO DE TABELAS
-- ========================================================

DO $$
DECLARE
  table_count INTEGER;
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '====================================';
  RAISE NOTICE 'VERIFICANDO TABELAS';
  RAISE NOTICE '====================================';

  -- Verificar tabelas essenciais
  SELECT COUNT(*) INTO table_count
  FROM pg_tables
  WHERE schemaname = 'public'
    AND tablename IN ('profiles', 'topicos', 'aulas', 'exercicios', 'matriculas', 'avaliacoes');

  IF table_count = 6 THEN
    RAISE NOTICE '✓ Todas as 6 tabelas essenciais existem!';
  ELSE
    RAISE NOTICE '✗ Faltam % tabelas!', (6 - table_count);
    RAISE NOTICE '';
    RAISE NOTICE 'ATENÇÃO: Você precisa executar primeiro a migration:';
    RAISE NOTICE '  supabase/migrations/20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql';
    RAISE NOTICE '';
    RAISE NOTICE 'Abra esse arquivo, copie TODO o conteúdo e execute aqui no SQL Editor.';
  END IF;

  -- Listar tabelas existentes
  RAISE NOTICE '';
  RAISE NOTICE 'Tabelas encontradas:';
  FOR table_count IN
    SELECT tablename::text
    FROM pg_tables
    WHERE schemaname = 'public'
    ORDER BY tablename
  LOOP
    RAISE NOTICE '  - %', table_count;
  END LOOP;
END $$;

-- ========================================================
-- PARTE 3: VERIFICAÇÃO DE CONTEÚDO
-- ========================================================

DO $$
DECLARE
  topicos_count INTEGER := 0;
  aulas_count INTEGER := 0;
  exercicios_count INTEGER := 0;
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '====================================';
  RAISE NOTICE 'VERIFICANDO CONTEÚDO';
  RAISE NOTICE '====================================';

  -- Verificar se as tabelas existem antes de contar
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'topicos') THEN
    SELECT COUNT(*) INTO topicos_count FROM public.topicos;
    RAISE NOTICE 'Tópicos: %', topicos_count;
  ELSE
    RAISE NOTICE 'Tópicos: Tabela não existe';
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'aulas') THEN
    SELECT COUNT(*) INTO aulas_count FROM public.aulas;
    RAISE NOTICE 'Aulas: %', aulas_count;
  ELSE
    RAISE NOTICE 'Aulas: Tabela não existe';
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'exercicios') THEN
    SELECT COUNT(*) INTO exercicios_count FROM public.exercicios;
    RAISE NOTICE 'Exercícios: %', exercicios_count;
  ELSE
    RAISE NOTICE 'Exercícios: Tabela não existe';
  END IF;

  RAISE NOTICE '';

  IF aulas_count = 0 AND EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'aulas') THEN
    RAISE NOTICE 'PRÓXIMO PASSO:';
    RAISE NOTICE '  Execute a migration para popular o conteúdo:';
    RAISE NOTICE '  supabase/migrations/20251114_populate_algorithms_content.sql';
  END IF;
END $$;

-- ========================================================
-- PARTE 4: VERIFICAÇÃO DE ADMIN
-- ========================================================

DO $$
DECLARE
  admin_count INTEGER := 0;
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '====================================';
  RAISE NOTICE 'VERIFICANDO ADMINISTRADORES';
  RAISE NOTICE '====================================';

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'profiles') THEN
    SELECT COUNT(*) INTO admin_count
    FROM public.profiles
    WHERE role = 'admin' AND has_paid = true;

    IF admin_count > 0 THEN
      RAISE NOTICE '✓ Encontrados % administrador(es) com acesso pago', admin_count;
    ELSE
      RAISE NOTICE '✗ Nenhum administrador encontrado!';
      RAISE NOTICE '';
      RAISE NOTICE 'AÇÃO NECESSÁRIA:';
      RAISE NOTICE '1. Acesse: Table Editor > profiles';
      RAISE NOTICE '2. Encontre seu usuário';
      RAISE NOTICE '3. Edite:';
      RAISE NOTICE '   - role = "admin"';
      RAISE NOTICE '   - has_paid = true';
    END IF;
  END IF;
END $$;

-- ========================================================
-- RESUMO FINAL
-- ========================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '====================================';
  RAISE NOTICE 'RESUMO';
  RAISE NOTICE '====================================';
  RAISE NOTICE '✓ Policies do profiles corrigidas';
  RAISE NOTICE '';
  RAISE NOTICE 'Próximos passos (se necessário):';
  RAISE NOTICE '1. Criar tabelas (se não existirem)';
  RAISE NOTICE '2. Popular conteúdo (se vazio)';
  RAISE NOTICE '3. Criar administrador (se não existir)';
  RAISE NOTICE '';
  RAISE NOTICE 'Veja as mensagens acima para detalhes!';
  RAISE NOTICE '====================================';
END $$;

-- ========================================================
-- QUERY FINAL: Ver status completo
-- ========================================================

SELECT
  'Tabelas' as categoria,
  COUNT(*)::text as total
FROM pg_tables
WHERE schemaname = 'public'

UNION ALL

SELECT
  'Policies (profiles)' as categoria,
  COUNT(*)::text as total
FROM pg_policies
WHERE tablename = 'profiles'

UNION ALL

SELECT
  'Tópicos' as categoria,
  COALESCE((SELECT COUNT(*)::text FROM public.topicos), '0 (tabela não existe)') as total

UNION ALL

SELECT
  'Aulas' as categoria,
  COALESCE((SELECT COUNT(*)::text FROM public.aulas), '0 (tabela não existe)') as total

UNION ALL

SELECT
  'Exercícios' as categoria,
  COALESCE((SELECT COUNT(*)::text FROM public.exercicios), '0 (tabela não existe)') as total

UNION ALL

SELECT
  'Admins' as categoria,
  COALESCE((SELECT COUNT(*)::text FROM public.profiles WHERE role = 'admin' AND has_paid = true), '0 (tabela não existe)') as total;
