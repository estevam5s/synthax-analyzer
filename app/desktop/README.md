# SynthaX Analyzer - Sistema de Análise de Algoritmos

![SynthaX Analyzer](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**SynthaX Analyzer** é um aplicativo desktop completo e profissional para análise de algoritmos, desenvolvido com Electron. Oferece ferramentas avançadas para professores e alunos analisarem a complexidade, performance e qualidade de código em múltiplas linguagens de programação.

## 🚀 Funcionalidades Principais

### 🔐 Sistema de Autenticação
- Login integrado com a plataforma web
- Suporte para professores e alunos
- Redirecionamento para registro no site oficial
- Credenciais de teste para desenvolvimento

### 📊 Dashboard Interativo
- Visualização de informações do sistema em tempo real
- Estatísticas de CPU, memória, SO e arquitetura
- Acesso rápido a todas as ferramentas
- Interface moderna e responsiva

### 🔍 Análise de Complexidade Big-O
Analise a complexidade temporal e espacial de algoritmos com suporte para todas as notações:

- **O(1)** - Constante
- **O(log log n)** - Log-log
- **O(log n)** - Logarítmica
- **O(√n)** - Raiz Quadrada
- **O(n)** - Linear
- **O(n log n)** - Linearítmica
- **O(n log² n)** - Log-quadrática
- **O(n√n)** - N Raiz N
- **O(n²)** - Quadrática
- **O(n² log n)** - Quadrática Log
- **O(n³)** - Cúbica
- **O(2^(n/2))** - Exponencial Média
- **O(2ⁿ)** - Exponencial
- **O(n!)** - Fatorial

**Recursos:**
- Editor de código integrado com syntax highlighting
- Análise estática de código
- Gráficos comparativos de complexidades
- Detecção automática de loops e recursões
- Sugestões de otimização

### 🌳 Análise de Grafos e Árvores
- Suporte para grafos direcionados e não-direcionados
- Análise de árvores binárias e n-árias
- Algoritmos implementados:
  - DFS (Depth-First Search)
  - BFS (Breadth-First Search)
  - Dijkstra
  - Percursos de árvore (in-order, pre-order, post-order)
- Visualização de propriedades estruturais
- Detecção de ciclos e conectividade

### ⚡ Medidor de Performance
- Execução e medição de código em tempo real
- Análise de:
  - Tempo de execução (ms)
  - Uso de memória (heap e external)
  - Plataforma e sistema operacional
- Histórico de execuções com gráficos
- Comparação entre linguagens de programação
- Detecção automática de hardware

### ✨ Otimizador de Código
- Análise inteligente de código
- Sugestões categorizadas por:
  - Complexidade
  - Performance
  - Uso de memória
  - Legibilidade
- Código otimizado gerado automaticamente
- Comparação antes/depois
- Métricas de melhoria
- Boas práticas e padrões comuns

## 💻 Linguagens Suportadas

- JavaScript
- Python
- Java
- C++
- Go (planejado)
- Rust (planejado)

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **CodeMirror** - Editor de código
- **Recharts & Chart.js** - Visualização de dados
- **Zustand** - Gerenciamento de estado
- **React Router** - Navegação

### Backend/Electron
- **Electron** - Framework desktop
- **Node.js** - Runtime
- **systeminformation** - Informações do sistema
- **acorn** - Parser JavaScript (AST)
- **vm2** - Execução segura de código

### Build & Desenvolvimento
- **Vite** - Build tool
- **electron-builder** - Empacotamento
- **ESLint** - Linting
- **TypeScript Compiler** - Verificação de tipos

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ (recomendado: 20+)
- npm ou yarn
- Git

### Passos de Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd synthax-pathfinder/app/desktop
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Inicie o modo de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
```

## 🚀 Scripts Disponíveis

### Desenvolvimento
```bash
npm run dev          # Inicia o app em modo desenvolvimento
npm run dev:renderer # Apenas o renderer (Vite)
npm run dev:electron # Apenas o processo Electron
```

### Build
```bash
npm run build        # Build completo (todas as plataformas)
npm run build:win    # Build para Windows (NSIS + Portable)
npm run build:mac    # Build para macOS (DMG + ZIP)
npm run build:linux  # Build para Linux (AppImage + deb + rpm)
```

### Utilitários
```bash
npm run preview      # Preview da build
npm run lint         # Executar ESLint
npm run type-check   # Verificar tipos TypeScript
```

## 🏗️ Estrutura do Projeto

```
app/desktop/
├── src/
│   ├── main/                 # Processo principal do Electron
│   │   ├── main.js          # Entry point
│   │   └── preload.js       # Preload script
│   ├── renderer/            # Processo renderer (React)
│   │   ├── components/      # Componentes React
│   │   │   ├── common/      # Componentes compartilhados
│   │   │   ├── auth/        # Componentes de autenticação
│   │   │   └── analyzers/   # Componentes de análise
│   │   ├── pages/           # Páginas da aplicação
│   │   │   ├── login/       # Página de login
│   │   │   ├── dashboard/   # Dashboard principal
│   │   │   ├── complexity/  # Análise de complexidade
│   │   │   ├── graphs/      # Grafos e árvores
│   │   │   ├── performance/ # Medidor de performance
│   │   │   └── optimizer/   # Otimizador de código
│   │   ├── services/        # Serviços e lógica de negócio
│   │   ├── styles/          # Estilos globais
│   │   ├── utils/           # Utilitários
│   │   ├── App.tsx          # Componente raiz
│   │   └── main.tsx         # Entry point do React
│   └── shared/              # Código compartilhado
│       └── types.d.ts       # Definições de tipos
├── public/                  # Arquivos públicos
├── dist/                    # Build output
├── package.json             # Dependências e scripts
├── tsconfig.json            # Configuração TypeScript
├── vite.config.ts           # Configuração Vite
├── tailwind.config.js       # Configuração Tailwind
└── README.md                # Este arquivo
```

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
# API da plataforma web
VITE_API_URL=https://plataforma-universidade.vercel.app/api

# Outras configurações
VITE_APP_NAME=SynthaX Analyzer
VITE_APP_VERSION=1.0.0
```

### Build Personalizado
Edite o `package.json` para personalizar as configurações de build:

```json
{
  "build": {
    "appId": "com.seu-dominio.synthax-analyzer",
    "productName": "SynthaX Analyzer",
    "copyright": "Copyright © 2025 Seu Nome"
  }
}
```

## 🎯 Casos de Uso

### Para Professores
- Criar exercícios de análise de algoritmos
- Avaliar soluções dos alunos
- Demonstrar diferentes complexidades
- Comparar implementações alternativas
- Ensinar otimização de código

### Para Alunos
- Praticar análise de complexidade
- Testar performance de algoritmos
- Aprender estruturas de dados
- Melhorar código com sugestões
- Comparar diferentes abordagens

## 🔐 Segurança

- Execução de código em ambiente sandboxed (vm2)
- Timeout automático para prevenir loops infinitos
- Isolamento de processos Electron
- Context isolation habilitado
- Node integration desabilitado no renderer

## 📊 Performance

O aplicativo foi otimizado para:
- Inicialização rápida (< 3 segundos)
- Baixo uso de memória (< 200MB em idle)
- Análise eficiente de código
- Renderização suave (60fps)
- Build otimizado com code splitting

## 🐛 Troubleshooting

### Problema: Aplicativo não inicia
**Solução:** Verifique se todas as dependências foram instaladas corretamente:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problema: Erro ao executar código
**Solução:** A execução direta só funciona para JavaScript. Outras linguagens usam análise estática.

### Problema: Build falha
**Solução:** Certifique-se de ter as ferramentas de build instaladas:
- Windows: `npm install --global windows-build-tools`
- Linux: `sudo apt-get install build-essential`
- macOS: Instale Xcode Command Line Tools

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo LICENSE para detalhes.

## 🔗 Links Úteis

- [Site da Plataforma](https://plataforma-universidade.vercel.app)
- [Documentação Electron](https://www.electronjs.org/docs)
- [Documentação React](https://react.dev)
- [Documentação TypeScript](https://www.typescriptlang.org/docs)

## 📧 Contato

Para dúvidas ou sugestões, entre em contato através do site da plataforma.

---

**Desenvolvido com ❤️ pela equipe SynthaX**

## 🎓 Credenciais de Teste

Para testar o aplicativo sem registro:

```
Email: teste@teste.com
Senha: 123456
```

> **Nota:** Para acesso completo, registre-se em: https://plataforma-universidade.vercel.app/auth
