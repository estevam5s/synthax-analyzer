#!/bin/bash

echo "======================================"
echo "  AlgoMaster - Setup de Algoritmos"
echo "======================================"
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar se está no diretório correto
if [ ! -d "supabase/migrations" ]; then
    echo -e "${RED}❌ Erro: Execute este script no diretório raiz do projeto${NC}"
    exit 1
fi

echo "Este script irá:"
echo "  1. Criar todas as tabelas necessárias"
echo "  2. Configurar Row Level Security (RLS)"
echo "  3. Popular o banco com 13 aulas de algoritmos"
echo "  4. Adicionar 8 exercícios práticos com soluções"
echo ""

read -p "Deseja continuar? (s/N): " response
if [[ ! "$response" =~ ^([sS][iI][mM]|[sS])$ ]]; then
    echo "Operação cancelada"
    exit 0
fi

echo ""
echo "======================================"
echo "   Aplicando Migrations"
echo "======================================"
echo ""

# Migration 1: Tabelas principais
echo -e "${YELLOW}[1/3]${NC} Criando tabelas principais..."
echo "   - profiles (usuários)"
echo "   - topicos (Big O, Ordenação, Grafos, etc.)"
echo "   - aulas (conteúdo das aulas)"
echo "   - exercicios (exercícios práticos)"
echo "   - matriculas (aluno -> aula)"
echo "   - avaliacoes (avaliações de aulas)"
echo "   - resolucoes_exercicios (respostas dos alunos)"
echo ""

cat supabase/migrations/20251114101554_99637b81-70c1-47a7-953f-6aaa8ca9a6d1.sql | psql "$DATABASE_URL" 2>&1 | grep -v "^$"

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro ao criar tabelas principais${NC}"
    echo "Você pode aplicar manualmente via Supabase Dashboard > SQL Editor"
    exit 1
fi

echo -e "${GREEN}✓${NC} Tabelas principais criadas"
echo ""

# Migration 2: Sistema Stripe
echo -e "${YELLOW}[2/3]${NC} Criando sistema Stripe e API Keys..."
echo "   - stripe_customers"
echo "   - stripe_payments"
echo "   - professor_api_keys"
echo "   - Funções: validate_api_key(), generate_api_key()"
echo ""

cat supabase/migrations/20251114124800_stripe_and_api_keys.sql | psql "$DATABASE_URL" 2>&1 | grep -v "^$"

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro ao criar sistema Stripe${NC}"
    echo "Você pode aplicar manualmente via Supabase Dashboard > SQL Editor"
    exit 1
fi

echo -e "${GREEN}✓${NC} Sistema Stripe configurado"
echo ""

# Migration 3: Conteúdo de algoritmos
echo -e "${YELLOW}[3/3]${NC} Populando conteúdo de algoritmos..."
echo ""
echo "Aulas que serão criadas:"
echo "  • Big O Notation"
echo "    1. Introdução ao Big O"
echo "    2. Complexidades Comuns (O(1), O(n), O(n²))"
echo "    3. Complexidade Logarítmica O(log n)"
echo "    4. Melhor, Pior e Caso Médio"
echo ""
echo "  • Algoritmos de Ordenação"
echo "    5. Bubble Sort"
echo "    6. Merge Sort"
echo "    7. Quick Sort"
echo ""
echo "  • Algoritmos de Busca"
echo "    8. Busca Linear"
echo "    9. Busca Binária"
echo ""
echo "  • Estruturas de Dados"
echo "    10. Arrays e Listas"
echo ""
echo "  • Programação Dinâmica"
echo "    11. Introdução à Programação Dinâmica"
echo ""
echo "  • Algoritmos em Grafos"
echo "    12. Introdução a Grafos"
echo "    13. DFS e BFS"
echo ""
echo "  + 8 exercícios com soluções detalhadas"
echo ""

cat supabase/migrations/20251114_populate_algorithms_content.sql | psql "$DATABASE_URL" 2>&1 | grep -v "^$"

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro ao popular conteúdo${NC}"
    echo "Você pode aplicar manualmente via Supabase Dashboard > SQL Editor"
    exit 1
fi

echo -e "${GREEN}✓${NC} Conteúdo populado com sucesso!"
echo ""

# Sucesso!
echo "======================================"
echo -e "${GREEN}✓ Setup concluído com sucesso!${NC}"
echo "======================================"
echo ""
echo -e "${GREEN}📚 Conteúdo adicionado:${NC}"
echo "   • 9 Tópicos de estudo"
echo "   • 13 Aulas completas"
echo "   • 8 Exercícios com soluções"
echo ""
echo -e "${GREEN}🎯 Próximos passos:${NC}"
echo ""
echo "1. Criar seu primeiro professor:"
echo "   • Acesse Supabase Dashboard"
echo "   • Vá em: Table Editor > profiles"
echo "   • Encontre seu usuário e edite:"
echo "     - role: 'admin'"
echo "     - has_paid: true"
echo ""
echo "2. Configurar variáveis de ambiente (.env):"
echo "   • VITE_SUPABASE_URL=sua-url"
echo "   • VITE_SUPABASE_ANON_KEY=sua-key"
echo "   • VITE_STRIPE_PUBLISHABLE_KEY=sua-stripe-key"
echo ""
echo "3. Iniciar o projeto:"
echo "   • npm install"
echo "   • npm run dev"
echo ""
echo "4. Acessar dashboards:"
echo "   • Professor: http://localhost:5173/dashboard"
echo "   • Aluno: http://localhost:5173/dashboard/aluno/:nome"
echo ""
echo -e "${YELLOW}📖 Consulte SISTEMA_EDUCACIONAL.md para documentação completa${NC}"
echo ""
