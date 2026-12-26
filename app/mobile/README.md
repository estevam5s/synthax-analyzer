# SynthaX Analyzer Mobile

Aplicativo móvel completo para aprendizado de algoritmos e programação, desenvolvido com React Native e Expo.

## 🚀 Tecnologias

- **Expo SDK 54.0.0** - Framework React Native
- **React Navigation 7** - Navegação (Stack, Tabs, Drawer)
- **Supabase** - Backend e Autenticação
- **Zustand** - Gerenciamento de Estado
- **TypeScript** - Tipagem estática
- **React Native Reanimated** - Animações
- **Expo Linear Gradient** - Gradientes
- **Formik + Yup** - Validação de formulários

## 📱 Funcionalidades

### Autenticação
- ✅ Login de Aluno e Professor
- ✅ Cadastro com seleção de perfil
- ✅ Recuperação de senha
- ✅ Integração com Supabase
- ✅ Armazenamento seguro de tokens

### Dashboard
- ✅ Estatísticas do usuário
- ✅ Sequência de estudos (Streak)
- ✅ Progresso em cursos
- ✅ Ações rápidas
- ✅ Notificações

### Suas Aulas
- ✅ Lista de cursos matriculados
- ✅ Filtros (Todos, Em Progresso, Completos)
- ✅ Progresso por curso
- ✅ Continuação de aulas

### Estatísticas
- ✅ Gráficos de progresso
- ✅ Total de cursos e aulas
- ✅ Tempo de estudo
- ✅ Ranking e pontos
- ✅ Sequência atual e recorde

### Comunidade
- ✅ Feed de publicações
- ✅ Criar posts
- ✅ Curtir e comentar
- ✅ Compartilhar código
- ✅ Interação social

### Conquistas
- ✅ Sistema de achievements
- ✅ Categorias (Learning, Streak, Social, Mastery)
- ✅ Pontos por conquista
- ✅ Progresso de desbloqueio

### Menu Hambúrguer (Drawer)
- ✅ Perfil do usuário
- ✅ Configurações
- ✅ Notificações
- ✅ Buscar cursos
- ✅ Favoritos
- ✅ Histórico
- ✅ Ajuda & Suporte
- ✅ Sobre o app

## 🏗️ Arquitetura

```
app/mobile/
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   └── ui/           # Componentes de UI (Button, Input, Card)
│   ├── config/           # Configurações
│   │   └── supabase.ts   # Cliente Supabase
│   ├── hooks/            # Custom hooks
│   ├── navigation/       # Sistema de navegação
│   │   ├── AuthNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   ├── DrawerNavigator.tsx
│   │   └── RootNavigator.tsx
│   ├── screens/          # Telas da aplicação
│   │   ├── auth/         # Telas de autenticação
│   │   ├── main/         # Telas principais (tabs)
│   │   └── drawer/       # Telas do drawer
│   ├── services/         # Serviços de API
│   │   ├── courseService.ts
│   │   ├── statisticsService.ts
│   │   └── communityService.ts
│   ├── store/            # Estado global (Zustand)
│   │   ├── authStore.ts
│   │   └── appStore.ts
│   ├── types/            # Tipos TypeScript
│   └── utils/            # Utilitários
├── assets/               # Imagens e ícones
├── App.tsx              # Componente raiz
├── app.json             # Configuração Expo
├── package.json         # Dependências
└── tsconfig.json        # Configuração TypeScript
```

## 🔧 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`

### Passos

1. **Navegar para o diretório**
```bash
cd app/mobile
```

2. **Instalar dependências**
```bash
npm install
```

3. **Configurar variáveis de ambiente**

Crie um arquivo `.env` com:
```env
EXPO_PUBLIC_SUPABASE_PROJECT_ID=hwmeooheqemalqnubnln
EXPO_PUBLIC_SUPABASE_URL=https://hwmeooheqemalqnubnln.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. **Iniciar o projeto**
```bash
npm start
```

5. **Executar no dispositivo**
```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## 📲 Executar no Dispositivo Físico

1. **Instale o Expo Go**
   - Android: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Escaneie o QR Code**
   - Execute `npm start`
   - Abra o Expo Go
   - Escaneie o QR code que aparece no terminal

## 🗄️ Banco de Dados (Supabase)

### Tabelas Necessárias

```sql
-- Perfis de usuários
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT CHECK (role IN ('student', 'teacher')),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP
);

-- Cursos
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  teacher_id UUID REFERENCES profiles(id),
  thumbnail_url TEXT,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration_hours INTEGER,
  students_count INTEGER DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Aulas
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  content TEXT,
  order INTEGER NOT NULL,
  duration_minutes INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Matrículas
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  course_id UUID REFERENCES courses(id),
  enrolled_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- Progresso
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  lesson_id UUID REFERENCES lessons(id),
  course_id UUID REFERENCES courses(id),
  completed BOOLEAN DEFAULT FALSE,
  progress_percentage INTEGER DEFAULT 0,
  time_spent_minutes INTEGER DEFAULT 0,
  last_accessed TIMESTAMP DEFAULT NOW()
);

-- Conquistas
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  points INTEGER DEFAULT 0,
  category TEXT CHECK (category IN ('learning', 'streak', 'social', 'mastery'))
);

-- Conquistas do usuário
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  achievement_id UUID REFERENCES achievements(id),
  unlocked_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Estatísticas do usuário
CREATE TABLE user_statistics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) UNIQUE,
  total_courses INTEGER DEFAULT 0,
  completed_courses INTEGER DEFAULT 0,
  total_lessons INTEGER DEFAULT 0,
  completed_lessons INTEGER DEFAULT 0,
  total_time_minutes INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_points INTEGER DEFAULT 0,
  achievements_unlocked INTEGER DEFAULT 0,
  rank TEXT DEFAULT 'Iniciante'
);

-- Posts da comunidade
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  content TEXT NOT NULL,
  code_snippet TEXT,
  language TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Curtidas em posts
CREATE TABLE post_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  post_id UUID REFERENCES community_posts(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, post_id)
);

-- Comentários em posts
CREATE TABLE post_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  post_id UUID REFERENCES community_posts(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🎨 Design System

### Cores
- **Primary**: `#3b82f6` (Blue 500)
- **Secondary**: `#1e293b` (Slate 800)
- **Background**: `#0f172a` (Slate 900)
- **Success**: `#10b981` (Green 500)
- **Warning**: `#f59e0b` (Amber 500)
- **Error**: `#ef4444` (Red 500)
- **Text**: `#e2e8f0` (Slate 200)
- **Text Muted**: `#94a3b8` (Slate 400)

### Componentes UI
- **Button**: Variantes (primary, secondary, outline, ghost)
- **Input**: Com validação e ícones
- **Card**: Variantes (default, gradient)

## 📱 Navegação

### Estrutura
```
RootNavigator
├── AuthNavigator (Stack)
│   ├── Login
│   ├── Register
│   └── ForgotPassword
└── DrawerNavigator
    └── TabNavigator (Bottom Tabs)
        ├── Dashboard
        ├── MyClasses
        ├── Statistics
        ├── Community
        └── Achievements
```

## 🔐 Autenticação

O app usa Supabase Auth com:
- Email/Password
- Armazenamento seguro (SecureStore)
- Refresh tokens automático
- Gerenciamento de sessão

## 🚀 Build para Produção

### Android
```bash
# Build APK
eas build --platform android --profile preview

# Build AAB (Google Play)
eas build --platform android --profile production
```

### iOS
```bash
# Build Simulator
eas build --platform ios --profile preview

# Build App Store
eas build --platform ios --profile production
```

## 📄 Licença

MIT License - SynthaX Team

## 👥 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📞 Suporte

- Email: contato@estevamsouza.com.br

---

**Desenvolvido com ❤️ pelo Estevam**
