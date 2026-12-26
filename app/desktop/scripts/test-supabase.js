// Script de teste para verificar conexão com Supabase
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://hwmeooheqemalqnubnln.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3bWVvb2hlcWVtYWxxbnVibmxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjA4MTcsImV4cCI6MjA3ODY5NjgxN30.eDjHgm8TSzAwi1vAqQ18HvTEMoe7N0sJzk08CZHMgGw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log('🔍 Testando conexão com Supabase...\n');

  try {
    // Teste 1: Listar tabelas de professores
    console.log('📋 Teste 1: Buscando professores...');
    const { data: professores, error: profError } = await supabase
      .from('professores')
      .select('*')
      .limit(5);

    if (profError) {
      console.error('❌ Erro ao buscar professores:', profError.message);
    } else {
      console.log('✅ Professores encontrados:', professores?.length || 0);
      if (professores && professores.length > 0) {
        console.log('📝 Estrutura da tabela professores:');
        console.log(JSON.stringify(professores[0], null, 2));
      }
    }
    console.log('');

    // Teste 2: Listar tabelas de alunos
    console.log('📋 Teste 2: Buscando alunos...');
    const { data: alunos, error: alunoError } = await supabase
      .from('alunos')
      .select('*')
      .limit(5);

    if (alunoError) {
      console.error('❌ Erro ao buscar alunos:', alunoError.message);
    } else {
      console.log('✅ Alunos encontrados:', alunos?.length || 0);
      if (alunos && alunos.length > 0) {
        console.log('📝 Estrutura da tabela alunos:');
        console.log(JSON.stringify(alunos[0], null, 2));
      }
    }
    console.log('');

    // Teste 3: Verificar autenticação
    console.log('📋 Teste 3: Testando autenticação...');
    console.log('ℹ️  Para testar login, forneça email e senha de um usuário existente');
    console.log('');

    // Teste 4: Verificar tabela auth.users
    console.log('📋 Teste 4: Verificando esquema de autenticação...');
    const { data: authData, error: authError } = await supabase.auth.getSession();

    if (authError) {
      console.log('ℹ️  Nenhuma sessão ativa (esperado para teste)');
    } else {
      console.log('Sessão:', authData);
    }
    console.log('');

    console.log('✅ Teste de conexão concluído!');
    console.log('');
    console.log('📌 Próximos passos:');
    console.log('1. Verifique se as tabelas professores e alunos possuem o campo "user_id"');
    console.log('2. Verifique se existe um usuário criado no auth.users do Supabase');
    console.log('3. Certifique-se de que o user_id nas tabelas corresponde ao ID do auth.users');

  } catch (error) {
    console.error('❌ Erro geral:', error.message);
  }
}

testConnection();
