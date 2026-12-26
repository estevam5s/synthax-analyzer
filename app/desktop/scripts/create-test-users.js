// Script para criar usuários de teste no Supabase
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://hwmeooheqemalqnubnln.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3bWVvb2hlcWVtYWxxbnVibmxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjA4MTcsImV4cCI6MjA3ODY5NjgxN30.eDjHgm8TSzAwi1vAqQ18HvTEMoe7N0sJzk08CZHMgGw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createTestUsers() {
  console.log('🚀 Criando usuários de teste no Supabase...\n');

  // Lista de usuários para criar
  const users = [
    {
      email: 'professor@teste.com',
      password: 'senha123',
      metadata: {
        name: 'Professor Teste',
        nome: 'Professor Teste',
        role: 'professor',
      },
    },
    {
      email: 'aluno@teste.com',
      password: 'senha123',
      metadata: {
        name: 'Aluno Teste',
        nome: 'Aluno Teste',
        role: 'aluno',
      },
    },
    {
      email: 'joao.professor@exemplo.com',
      password: 'senha123',
      metadata: {
        name: 'João Silva',
        nome: 'João Silva',
        role: 'professor',
      },
    },
    {
      email: 'maria.aluna@exemplo.com',
      password: 'senha123',
      metadata: {
        name: 'Maria Santos',
        nome: 'Maria Santos',
        role: 'aluno',
      },
    },
  ];

  for (const user of users) {
    try {
      console.log(`\n📧 Criando: ${user.email}`);
      console.log(`👤 Nome: ${user.metadata.name}`);
      console.log(`🎭 Role: ${user.metadata.role}`);

      const { data, error } = await supabase.auth.signUp({
        email: user.email,
        password: user.password,
        options: {
          data: user.metadata,
        },
      });

      if (error) {
        if (error.message.includes('already registered')) {
          console.log(`ℹ️  Usuário já existe: ${user.email}`);
        } else {
          console.error(`❌ Erro: ${error.message}`);
        }
      } else {
        console.log(`✅ Usuário criado com sucesso!`);
        console.log(`   ID: ${data.user?.id}`);
        console.log(`   Email: ${data.user?.email}`);
      }
    } catch (error) {
      console.error(`❌ Erro ao criar ${user.email}:`, error.message);
    }
  }

  console.log('\n\n✅ Processo concluído!');
  console.log('\n📋 Credenciais para teste:');
  console.log('\n👨‍🏫 PROFESSOR:');
  console.log('   Email: professor@teste.com');
  console.log('   Senha: senha123');
  console.log('\n👨‍🎓 ALUNO:');
  console.log('   Email: aluno@teste.com');
  console.log('   Senha: senha123');
  console.log('\n💡 NOTA IMPORTANTE:');
  console.log('   Se o Supabase tiver email confirmation habilitado,');
  console.log('   você precisará confirmar os emails antes de fazer login.');
  console.log('   Verifique o dashboard do Supabase em:');
  console.log('   https://hwmeooheqemalqnubnln.supabase.co/project/_/auth/users');
}

createTestUsers();
