-- ==============================================
-- MIGRAÇÃO: Stripe + Sistema de Chaves API
-- Criado em: 2025-11-14
-- ==============================================

-- ==============================================
-- TABELA: stripe_customers
-- Armazena clientes Stripe vinculados a PROFESSORES
-- ==============================================

CREATE TABLE IF NOT EXISTS public.stripe_customers (
  -- Chave primária
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Referência ao usuário do Supabase Auth (PROFESSOR)
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- ID do cliente no Stripe (cus_xxxx)
  stripe_customer_id TEXT UNIQUE,

  -- ID da assinatura no Stripe (sub_xxxx)
  subscription_id TEXT,

  -- Status da assinatura
  -- Valores possíveis: 'active', 'inactive', 'canceled', 'past_due', 'trialing'
  subscription_status TEXT DEFAULT 'inactive',

  -- Período da assinatura
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,

  -- Se a assinatura será cancelada no final do período
  cancel_at_period_end BOOLEAN DEFAULT FALSE,

  -- Datas de controle
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para melhorar performance
CREATE INDEX idx_stripe_customers_user_id ON public.stripe_customers(user_id);
CREATE INDEX idx_stripe_customers_stripe_customer_id ON public.stripe_customers(stripe_customer_id);
CREATE INDEX idx_stripe_customers_subscription_status ON public.stripe_customers(subscription_status);

-- ==============================================
-- TABELA: stripe_payments
-- Histórico de todos os pagamentos
-- ==============================================

CREATE TABLE IF NOT EXISTS public.stripe_payments (
  -- Chave primária
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Referência ao usuário (PROFESSOR)
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- ID do payment intent no Stripe (pi_xxxx)
  stripe_payment_intent_id TEXT UNIQUE,

  -- ID da sessão de checkout (cs_xxxx)
  stripe_session_id TEXT,

  -- Valor em centavos (ex: 100 = R$ 1,00)
  amount INTEGER NOT NULL,

  -- Moeda (BRL, USD, EUR, etc)
  currency TEXT NOT NULL DEFAULT 'brl',

  -- Status do pagamento
  -- Valores: 'succeeded', 'pending', 'failed', 'canceled'
  status TEXT NOT NULL,

  -- ID do método de pagamento (pm_xxxx)
  payment_method TEXT,

  -- Descrição do pagamento
  description TEXT,

  -- Data de criação
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_stripe_payments_user_id ON public.stripe_payments(user_id);
CREATE INDEX idx_stripe_payments_status ON public.stripe_payments(status);
CREATE INDEX idx_stripe_payments_created_at ON public.stripe_payments(created_at DESC);

-- ==============================================
-- TABELA: professor_api_keys
-- Chaves API geradas pelos professores para seus alunos
-- ==============================================

CREATE TABLE IF NOT EXISTS public.professor_api_keys (
  -- Chave primária
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- ID do professor que gerou a chave
  professor_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Chave API (será gerada de forma única)
  api_key TEXT UNIQUE NOT NULL,

  -- Nome/descrição da chave (para o professor identificar)
  key_name TEXT NOT NULL,

  -- Número máximo de alunos que podem usar esta chave
  max_students INTEGER DEFAULT NULL,

  -- Número atual de alunos usando esta chave
  current_students INTEGER DEFAULT 0,

  -- Status da chave
  is_active BOOLEAN DEFAULT TRUE,

  -- Data de expiração (opcional)
  expires_at TIMESTAMPTZ DEFAULT NULL,

  -- Datas de controle
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_professor_api_keys_professor_id ON public.professor_api_keys(professor_id);
CREATE INDEX idx_professor_api_keys_api_key ON public.professor_api_keys(api_key);
CREATE INDEX idx_professor_api_keys_is_active ON public.professor_api_keys(is_active);

-- ==============================================
-- NOTA: Tabela profiles já foi criada na migration anterior (000_create_profiles.sql)
-- Esta migration apenas configura as políticas RLS específicas para o sistema de pagamentos
-- ==============================================

-- ==============================================
-- ROW LEVEL SECURITY (RLS)
-- Controle de acesso aos dados
-- ==============================================

-- Ativar RLS nas tabelas
ALTER TABLE public.stripe_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stripe_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professor_api_keys ENABLE ROW LEVEL SECURITY;

-- ==============================================
-- POLÍTICAS RLS: stripe_customers
-- ==============================================

-- Professores podem ver apenas seus próprios dados
CREATE POLICY "Professors can view own customer data"
  ON public.stripe_customers
  FOR SELECT
  USING (auth.uid() = user_id);

-- Professores podem inserir/atualizar seus próprios dados
CREATE POLICY "Professors can insert own customer data"
  ON public.stripe_customers
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Professors can update own customer data"
  ON public.stripe_customers
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Service role tem acesso total (para webhooks)
CREATE POLICY "Service role has full access to customers"
  ON public.stripe_customers
  FOR ALL
  USING (auth.role() = 'service_role');

-- ==============================================
-- POLÍTICAS RLS: stripe_payments
-- ==============================================

-- Professores podem ver apenas seus próprios pagamentos
CREATE POLICY "Professors can view own payments"
  ON public.stripe_payments
  FOR SELECT
  USING (auth.uid() = user_id);

-- Service role tem acesso total
CREATE POLICY "Service role has full access to payments"
  ON public.stripe_payments
  FOR ALL
  USING (auth.role() = 'service_role');

-- ==============================================
-- POLÍTICAS RLS: professor_api_keys
-- ==============================================

-- Professores podem ver apenas suas próprias chaves
CREATE POLICY "Professors can view own api keys"
  ON public.professor_api_keys
  FOR SELECT
  USING (auth.uid() = professor_id);

-- Professores podem criar suas próprias chaves
CREATE POLICY "Professors can create own api keys"
  ON public.professor_api_keys
  FOR INSERT
  WITH CHECK (auth.uid() = professor_id);

-- Professores podem atualizar suas próprias chaves
CREATE POLICY "Professors can update own api keys"
  ON public.professor_api_keys
  FOR UPDATE
  USING (auth.uid() = professor_id);

-- Professores podem deletar suas próprias chaves
CREATE POLICY "Professors can delete own api keys"
  ON public.professor_api_keys
  FOR DELETE
  USING (auth.uid() = professor_id);

-- Service role tem acesso total (para validação de chaves)
CREATE POLICY "Service role has full access to api keys"
  ON public.professor_api_keys
  FOR ALL
  USING (auth.role() = 'service_role');

-- ==============================================
-- POLÍTICAS RLS: profiles (atualização)
-- ==============================================

-- Permitir que qualquer pessoa veja o perfil de professores (para validar chaves)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles
  FOR SELECT
  USING (true);

-- Usuários podem atualizar apenas seu próprio perfil
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- Alunos podem ver perfis de seus professores
DROP POLICY IF EXISTS "Students can view their professor profile" ON public.profiles;
CREATE POLICY "Students can view their professor profile"
  ON public.profiles
  FOR SELECT
  USING (
    auth.uid() IN (
      SELECT id FROM public.profiles WHERE professor_id = profiles.id
    )
  );

-- Professores podem ver perfis de seus alunos
DROP POLICY IF EXISTS "Professors can view their students profiles" ON public.profiles;
CREATE POLICY "Professors can view their students profiles"
  ON public.profiles
  FOR SELECT
  USING (
    auth.uid() = professor_id
  );

-- ==============================================
-- TRIGGERS
-- Atualiza updated_at automaticamente
-- ==============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_stripe_customers_updated_at
  BEFORE UPDATE ON public.stripe_customers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_professor_api_keys_updated_at
  BEFORE UPDATE ON public.professor_api_keys
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ==============================================
-- FUNÇÃO: Gerar chave API única
-- ==============================================

CREATE OR REPLACE FUNCTION generate_api_key()
RETURNS TEXT AS $$
DECLARE
  key TEXT;
  key_exists BOOLEAN := TRUE;
BEGIN
  WHILE key_exists LOOP
    -- Gerar chave aleatória (formato: APK_xxxxxxxxxxxxxxxxxx)
    key := 'APK_' || encode(gen_random_bytes(16), 'hex');

    -- Verificar se a chave já existe
    SELECT EXISTS(
      SELECT 1 FROM public.professor_api_keys WHERE api_key = key
    ) INTO key_exists;
  END LOOP;

  RETURN key;
END;
$$ LANGUAGE plpgsql;

-- ==============================================
-- FUNÇÃO: Validar chave API
-- ==============================================

CREATE OR REPLACE FUNCTION validate_api_key(p_api_key TEXT)
RETURNS TABLE(
  is_valid BOOLEAN,
  professor_id UUID,
  professor_name TEXT,
  key_name TEXT,
  can_register BOOLEAN,
  message TEXT
) AS $$
DECLARE
  v_key RECORD;
  v_professor RECORD;
BEGIN
  -- Buscar chave API
  SELECT * INTO v_key
  FROM public.professor_api_keys
  WHERE api_key = p_api_key;

  -- Chave não existe
  IF NOT FOUND THEN
    RETURN QUERY SELECT FALSE, NULL::UUID, NULL::TEXT, NULL::TEXT, FALSE, 'Chave API inválida';
    RETURN;
  END IF;

  -- Chave inativa
  IF NOT v_key.is_active THEN
    RETURN QUERY SELECT FALSE, v_key.professor_id, NULL::TEXT, v_key.key_name, FALSE, 'Chave API desativada';
    RETURN;
  END IF;

  -- Chave expirada
  IF v_key.expires_at IS NOT NULL AND v_key.expires_at < NOW() THEN
    RETURN QUERY SELECT FALSE, v_key.professor_id, NULL::TEXT, v_key.key_name, FALSE, 'Chave API expirada';
    RETURN;
  END IF;

  -- Limite de alunos atingido
  IF v_key.max_students IS NOT NULL AND v_key.current_students >= v_key.max_students THEN
    RETURN QUERY SELECT FALSE, v_key.professor_id, NULL::TEXT, v_key.key_name, FALSE, 'Limite de alunos atingido para esta chave';
    RETURN;
  END IF;

  -- Buscar dados do professor
  SELECT nome_completo INTO v_professor
  FROM public.profiles
  WHERE id = v_key.professor_id;

  -- Chave válida
  RETURN QUERY SELECT TRUE, v_key.professor_id, v_professor.nome_completo, v_key.key_name, TRUE, 'Chave API válida';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================
-- FUNÇÃO: Incrementar contador de alunos
-- ==============================================

CREATE OR REPLACE FUNCTION increment_api_key_usage(p_api_key TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE public.professor_api_keys
  SET current_students = current_students + 1,
      updated_at = NOW()
  WHERE api_key = p_api_key;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================
-- COMENTÁRIOS (Documentação)
-- ==============================================

COMMENT ON TABLE public.stripe_customers IS 'Armazena informações de clientes Stripe vinculados a professores';
COMMENT ON TABLE public.stripe_payments IS 'Histórico de todos os pagamentos processados via Stripe';
COMMENT ON TABLE public.professor_api_keys IS 'Chaves API geradas pelos professores para registro de alunos';
COMMENT ON COLUMN public.stripe_customers.subscription_status IS 'Status possíveis: active, inactive, canceled, past_due, trialing';
COMMENT ON COLUMN public.stripe_payments.amount IS 'Valor em centavos (100 = R$ 1,00)';
COMMENT ON COLUMN public.professor_api_keys.api_key IS 'Chave API única no formato APK_xxxxxxxxxx';
COMMENT ON COLUMN public.profiles.has_paid IS 'Indica se o professor pagou (apenas para role=admin)';
COMMENT ON COLUMN public.profiles.professor_id IS 'ID do professor ao qual o aluno está vinculado';
COMMENT ON COLUMN public.profiles.api_key_used IS 'Chave API usada pelo aluno no registro';

-- ==============================================
-- FIM DA MIGRAÇÃO
-- ==============================================
