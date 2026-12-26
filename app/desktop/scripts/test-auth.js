// Script para testar autenticação direta
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://hwmeooheqemalqnubnln.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3bWVvb2hlcWVtYWxxbnVibmxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjA4MTcsImV4cCI6MjA3ODY5NjgxN30.eDjHgm8TSzAwi1vAqQ18HvTEMoe7N0sJzk08CZHMgGw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testAuth() {
  console.log('🔐 Testando autenticação Supabase...\n');

  // Teste com credenciais de exemplo
  const testEmail = 'professor@exemplo.com';
  const testPassword = 'senha123';

  console.log(`📧 Tentando login com: ${testEmail}`);
  console.log('🔑 Senha: ${testPassword}\n');

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: testEmail,
      password: testPassword,
    });

    if (error) {
      console.error('❌ Erro ao fazer login:', error.message);
      console.log('\n💡 Isso pode significar que:');
      console.log('   1. O usuário não existe no Supabase');
      console.log('   2. A senha está incorreta');
      console.log('   3. A autenticação não está habilitada no Supabase');
      console.log('\n📝 Você precisa criar um usuário no Supabase primeiro:');
      console.log('   - Acesse: https://hwmeooheqemalqnubnln.supabase.co/auth/users');
      console.log('   - Clique em "Add user"');
      console.log('   - Crie um usuário com email e senha');
    } else {
      console.log('✅ Login bem-sucedido!');
      console.log('\n👤 Dados do usuário:');
      console.log(JSON.stringify(data.user, null, 2));
      console.log('\n🔑 Sessão:');
      console.log('Access Token:', data.session?.access_token?.substring(0, 50) + '...');
    }
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
}

testAuth();
