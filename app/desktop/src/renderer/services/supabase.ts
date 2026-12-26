import { createClient } from '@supabase/supabase-js';

// Configuração do Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos
export interface Professor {
  id: string;
  nome: string;
  email: string;
  created_at: string;
}

export interface Aluno {
  id: string;
  nome: string;
  email: string;
  professor_id?: string;
  created_at: string;
}

// Funções de autenticação
export async function signIn(email: string, password: string) {
  try {
    console.log('🔐 Tentando login com Supabase...');
    console.log('📧 Email:', email);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('❌ Erro Supabase:', error.message);
      throw error;
    }

    console.log('✅ Login Supabase OK!');
    console.log('👤 Usuário autenticado:', data.user?.email);

    // Obter metadados do usuário (role, nome, etc)
    const userMetadata = data.user?.user_metadata || {};
    const appMetadata = data.user?.app_metadata || {};

    console.log('📋 User Metadata:', userMetadata);
    console.log('📋 App Metadata:', appMetadata);

    // Determinar o tipo de usuário baseado nos metadados
    let userType = {
      type: userMetadata.role || appMetadata.role || 'professor',
      data: {
        id: data.user?.id,
        user_id: data.user?.id,
        nome: userMetadata.name || userMetadata.nome || data.user?.email?.split('@')[0] || 'Usuário',
        email: data.user?.email,
        role: userMetadata.role || appMetadata.role || 'professor',
        professor_id: userMetadata.professor_id,
      },
    };

    console.log('✅ Tipo de usuário identificado:', userType);

    return {
      success: true,
      user: data.user,
      session: data.session,
      userType,
    };
  } catch (error: any) {
    console.error('❌ Erro no signIn:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return !error;
}

// Função auxiliar para obter tipo de usuário (não usa mais tabelas)
export async function getUserType(userId: string) {
  console.log('⚠️ getUserType está deprecated - use metadados do auth.users');
  return {
    type: 'professor',
    data: {
      id: userId,
      user_id: userId,
      nome: 'Usuário',
      email: 'usuario@exemplo.com',
    },
  };
}

// Função para criar usuário de teste no Supabase
export async function createTestUser(
  email: string,
  password: string,
  metadata: { name?: string; role?: 'professor' | 'aluno'; professor_id?: string } = {}
) {
  try {
    console.log('🆕 Criando usuário de teste:', email);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: metadata.name || email.split('@')[0],
          nome: metadata.name || email.split('@')[0],
          role: metadata.role || 'professor',
          professor_id: metadata.professor_id,
        },
      },
    });

    if (error) {
      console.error('❌ Erro ao criar usuário:', error.message);
      throw error;
    }

    console.log('✅ Usuário criado com sucesso!');
    console.log('📧 Email:', data.user?.email);
    console.log('🆔 ID:', data.user?.id);
    console.log('📋 Metadata:', data.user?.user_metadata);

    return {
      success: true,
      user: data.user,
    };
  } catch (error: any) {
    console.error('❌ Erro ao criar usuário:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

// Funções para professores
export async function getProfessor(id: string) {
  const { data, error } = await supabase
    .from('professores')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function getAlunosDoProfessor(professorId: string) {
  const { data, error } = await supabase
    .from('alunos')
    .select('*')
    .eq('professor_id', professorId);

  if (error) throw error;
  return data;
}

// Funções para alunos
export async function getAluno(id: string) {
  const { data, error } = await supabase
    .from('alunos')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Funções de progresso
export async function salvarProgresso(alunoId: string, dados: any) {
  const { data, error } = await supabase
    .from('progressos')
    .upsert({
      aluno_id: alunoId,
      ...dados,
      updated_at: new Date().toISOString(),
    });

  if (error) throw error;
  return data;
}

export async function getProgresso(alunoId: string) {
  const { data, error } = await supabase
    .from('progressos')
    .select('*')
    .eq('aluno_id', alunoId)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

// Funções de exercícios
export async function getExercicios() {
  const { data, error } = await supabase
    .from('exercicios')
    .select('*')
    .order('ordem', { ascending: true });

  if (error) throw error;
  return data;
}

export async function salvarResposta(alunoId: string, exercicioId: string, resposta: any) {
  const { data, error } = await supabase
    .from('respostas')
    .upsert({
      aluno_id: alunoId,
      exercicio_id: exercicioId,
      resposta,
      created_at: new Date().toISOString(),
    });

  if (error) throw error;
  return data;
}
