# 🚀 Guia de Início Rápido - SynthaX Mobile

## Instalação Rápida

```bash
# 1. Navegar para o diretório
cd app/mobile

# 2. Instalar dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npm start
```

## Executar no Celular

### Opção 1: Expo Go (Recomendado para desenvolvimento)

1. Instale o **Expo Go** no seu celular:
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Execute `npm start`

3. Escaneie o QR code:
   - **Android**: Use o app Expo Go
   - **iOS**: Use a câmera nativa

### Opção 2: Emulador/Simulador

**Android (Windows/Mac/Linux):**
```bash
npm run android
```

**iOS (Somente Mac):**
```bash
npm run ios
```

## Estrutura do Projeto

```
app/mobile/
├── src/
│   ├── components/      # Componentes reutilizáveis
│   ├── navigation/      # Configuração de navegação
│   ├── screens/         # Telas do app
│   ├── services/        # Comunicação com API
│   ├── store/           # Estado global (Zustand)
│   └── types/           # Tipos TypeScript
├── App.tsx             # Ponto de entrada
└── package.json        # Dependências
```

## Funcionalidades Principais

### 1. Autenticação
- Login de Aluno e Professor
- Cadastro com seleção de perfil
- Recuperação de senha

### 2. Dashboard
- Estatísticas pessoais
- Sequência de estudos
- Ações rápidas

### 3. Minhas Aulas
- Cursos matriculados
- Progresso por curso
- Continuar aprendendo

### 4. Estatísticas
- Gráficos de progresso
- Tempo de estudo
- Ranking

### 5. Comunidade
- Feed de posts
- Compartilhar código
- Interação social

### 6. Conquistas
- Sistema de achievements
- Pontos e badges

### 7. Menu Drawer
- Perfil
- Configurações
- Notificações
- Buscar cursos
- E muito mais!

## Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar na Web
npm run web

# Limpar cache
expo start -c
```

## Configuração do Backend (Supabase)

As variáveis de ambiente já estão configuradas no arquivo `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://hwmeooheqemalqnubnln.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Credenciais de Teste

Para testar o aplicativo, você pode criar uma conta diretamente no app ou usar:

- **Tipo**: Aluno ou Professor
- **Email**: seu@email.com
- **Senha**: mínimo 6 caracteres

## Troubleshooting

### Erro: "Metro bundler not running"
```bash
expo start -c
```

### Erro: "Unable to resolve module"
```bash
npm install
expo start -c
```

### Erro de permissões no Android
- Vá em Configurações > Apps > Expo Go > Permissões
- Ative as permissões necessárias

### App não conecta no dispositivo físico
- Certifique-se de estar na mesma rede Wi-Fi
- Desative VPN se estiver usando
- Tente usar modo Tunnel: `expo start --tunnel`

## Próximos Passos

1. ✅ Testar todas as funcionalidades
2. ✅ Personalizar cores e temas
3. ✅ Adicionar mais cursos no Supabase
4. ✅ Configurar notificações push
5. ✅ Fazer build para produção

## Suporte

Encontrou algum problema? Entre em contato:
- Email: suporte@synthax.com
- Issues: [GitHub Issues]

---

**Bom desenvolvimento! 🚀**
