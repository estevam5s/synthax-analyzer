import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.content}>
          <Card variant="gradient" style={styles.logoCard}>
            <View style={styles.logoContainer}>
              <Ionicons name="code-slash" size={60} color="#fff" />
            </View>
            <Text style={styles.appName}>SynthaX Analyzer</Text>
            <Text style={styles.version}>Versão 1.0.0</Text>
            <Text style={styles.tagline}>Domine Algoritmos Em Qualquer Lugar</Text>
          </Card>

          <Card style={styles.infoCard}>
            <Text style={styles.infoTitle}>Sobre o Aplicativo</Text>
            <Text style={styles.infoText}>
              SynthaX Analyzer é uma plataforma completa de ensino de algoritmos e programação.
              Aprenda no seu próprio ritmo com cursos de qualidade, acompanhe seu progresso e
              conecte-se com uma comunidade ativa de estudantes e professores.
            </Text>
          </Card>

          <Card style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Funcionalidades</Text>
            <View style={styles.feature}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={styles.featureText}>Cursos completos de algoritmos</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={styles.featureText}>Acompanhamento de progresso</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={styles.featureText}>Sistema de conquistas</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={styles.featureText}>Comunidade ativa</Text>
            </View>
          </Card>

          <Text style={styles.copyright}>© 2025 SynthaX Team. Todos os direitos reservados.</Text>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { padding: 20, gap: 20 },
  logoCard: { alignItems: 'center', paddingVertical: 40 },
  logoContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  appName: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  version: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 12 },
  tagline: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
  infoCard: { padding: 20 },
  infoTitle: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 12 },
  infoText: { fontSize: 15, color: '#94a3b8', lineHeight: 24 },
  featuresCard: { padding: 20 },
  featuresTitle: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 16 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  featureText: { fontSize: 15, color: '#e2e8f0' },
  copyright: { fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 20 },
});
