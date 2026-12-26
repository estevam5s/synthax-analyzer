<div align="center">

<img src="public/brand-logo.png" alt="AlgoMaster" width="130" />

# AlgoMaster — Plataforma de Algoritmos e Complexidade

**Domine algoritmos e complexidade computacional: aulas, laboratórios, analisador de complexidade (Big-O), fórum, projetos da comunidade e área do professor.**

O **AlgoMaster** (Synthax Analyzer) é uma plataforma educacional de **algoritmos e complexidade computacional**: **aulas** e **labs** práticos, um **analisador de complexidade** (Big-O), **fórum**, **projetos da comunidade** e um **dashboard do professor** para gerir turmas — com planos e autenticação.

🔗 **Produção:** [synthax-analyzer.vercel.app](https://synthax-analyzer.vercel.app)

<br/>

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Radix_UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![IA](https://img.shields.io/badge/IA-8A2BE2?style=for-the-badge&logo=openai&logoColor=white)
![React_Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

</div>

---

## 🎯 O que é o AlgoMaster

Uma plataforma para **ensinar e aprender algoritmos**: teoria (aulas) + prática (labs) + análise de complexidade + comunidade — com área do professor para acompanhar alunos.

## 👥 Para quem serve

- **Professores de programação** que gerenciam turmas.
- **Estudantes** de algoritmos e estruturas de dados.
- Quem quer entender **Big-O** e complexidade na prática.

## ✨ Funcionalidades

- **Aulas** — conteúdo por tema (`Aulas`, `AulaDetail`)
- **Analisador de complexidade** — Big-O de trechos de código (`ComplexityAnalyzer`)
- **Laboratórios** — prática guiada (`Labs`)
- **Fórum e comunidade** — (`Forum`, `CommunityProjects`)
- **Dashboard do professor** — gestão de turmas (`ProfessorDashboardNew`)
- **Planos e docs** — (`Pricing`, `Documentation`)

## 🧰 Stack tecnológica

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** + **Radix UI** (shadcn/ui)
- **Supabase** (Postgres, Auth, RLS)
- **IA** (análise/tutoria) · **React Router** · **Vercel**

## 🧭 Rotas principais

- **Site**: `/` (Index), `/pricing`, `/documentation`, `/auth`, `/cookies`
- **App**: `/aulas`, `/aulas/:id` (AulaDetail), `/complexity` (ComplexityAnalyzer), `/labs`, `/forum`, `/community` (CommunityProjects), `/professor` (ProfessorDashboardNew)

## 🔐 Variáveis de ambiente

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_AI_API_KEY=...
```

## ▶️ Como rodar localmente

```bash
npm install
cp .env.example .env   # variáveis VITE_*
npm run dev            # http://localhost:5173
```

## 📜 Scripts

| Script | Ação |
|---|---|
| `npm run dev` | desenvolvimento (Vite) |
| `npm run build` | build de produção |
| `npm run preview` | pré-visualiza o build |

## 🛡️ Segurança

- Autenticação e isolamento de dados por conta (RLS no Supabase).\n- Webhooks de pagamento assinados; chave `service_role` restrita ao servidor.\n- 2FA quando disponível e boas práticas de headers/CSP.

## 🗺️ Roadmap

- Execução de código no navegador
- Correção automática de exercícios por IA
- Trilhas por nível/curso
- Gamificação (XP/ranking)

## 📄 Licença

Projeto proprietário. Todos os direitos reservados ao autor.

---

<div align="center">
Feito com ❤ · <a href="https://synthax-analyzer.vercel.app">synthax-analyzer.vercel.app</a>
</div>
