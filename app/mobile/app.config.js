require('dotenv').config();

module.exports = {
  expo: {
    name: "SynthaX Analyzer",
    slug: "synthax-analyzer",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#0f172a"
    },
    assetBundlePatterns: [
      "**/*"
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.synthax.analyzer"
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#0f172a"
      },
      package: "com.synthax.analyzer",
      permissions: [
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
        "NOTIFICATIONS"
      ]
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      [
        "expo-notifications",
        {
          // Removido icon e color - usar ícone padrão do Android
          // ou aguardar criação de ícone válido
        }
      ]
    ],
    extra: {
      eas: {
        projectId: "9606d3d5-88dd-4501-92b9-399d3c73c55a"
      },
      supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://hwmeooheqemalqnubnln.supabase.co',
      supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3bWVvb2hlcWVtYWxxbnVibmxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjA4MTcsImV4cCI6MjA3ODY5NjgxN30.eDjHgm8TSzAwi1vAqQ18HvTEMoe7N0sJzk08CZHMgGw',
    }
  }
};